import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import { invalidatePyqBankCache } from "@/lib/notes-pyq-sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabase() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "").trim();
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

function normalizeQuestionText(raw: string): string {
  return String(raw || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.,?!:;()\[\]{}"'\u2018\u2019\u201C\u201D\u2013\u2014\-_/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export interface DuplicateItem {
  id: string;
  examName: string;
  year: string;
  paper: string;
  subject: string;
  topic: string;
  subtopic: string;
  question: string;
  hasBilingual: boolean;
  hasAll4Exp: boolean;
  expLength: number;
}

function hasFourOptExps(m: Record<string, unknown>): boolean {
  const arr = m.optionExplanations;
  return Array.isArray(arr) && arr.length === 4 && arr.every((x) => String(x || "").trim().length > 0);
}

export async function GET(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Supabase service key missing." }, { status: 500 });
  }

  try {
    const { count, error: countErr } = await supabase
      .from("content")
      .select("id", { count: "exact", head: true })
      .eq("content_type", "pyq");
    if (countErr) throw new Error(countErr.message);

    const total = count ?? 0;
    const pageSize = 1000;
    const concurrency = 4;
    const totalPages = Math.ceil(total / pageSize);
    const groups = new Map<string, DuplicateItem[]>();
    let scanned = 0;

    for (let p = 0; p < totalPages; p += concurrency) {
      const batch = Array.from({ length: Math.min(concurrency, totalPages - p) }, (_, i) => p + i);
      const responses = await Promise.all(
        batch.map((pageIdx) => {
          const from = pageIdx * pageSize;
          return supabase
            .from("content")
            .select(
              "id,title,exam_name:metadata->>examName,exam:metadata->>exam,year:metadata->>year,paper:metadata->>paper,subject:metadata->>subject,topic:metadata->>topic,subtopic:metadata->>subtopic,question:metadata->>question,question_or:metadata->>question_or,explanation:metadata->>explanation,opt_exps:metadata->optionExplanations"
            )
            .eq("content_type", "pyq")
            .order("id", { ascending: true })
            .range(from, from + pageSize - 1);
        })
      );

      for (const res of responses) {
        if (res.error) throw new Error(res.error.message);
        for (const r of (res.data || []) as unknown as Array<Record<string, unknown>>) {
          scanned++;
          const id = String(r.id || "").trim();
          const qText = String(r.question || r.title || "").trim();
          if (!id || qText.length < 15) continue;
          const norm = normalizeQuestionText(qText);
          if (norm.length < 12) continue;
          const optExps = Array.isArray(r.opt_exps) ? r.opt_exps : [];
          const hasAll4 = optExps.length === 4 && optExps.every((x) => String(x || "").trim().length > 0);
          const item: DuplicateItem = {
            id,
            examName: String(r.exam_name || r.exam || "PYQ").trim(),
            year: String(r.year || "").trim(),
            paper: String(r.paper || "").trim(),
            subject: String(r.subject || "").trim(),
            topic: String(r.topic || "").trim(),
            subtopic: String(r.subtopic || "").trim(),
            question: qText,
            hasBilingual: Boolean(String(r.question_or || "").trim()),
            hasAll4Exp: hasAll4,
            expLength: String(r.explanation || "").trim().length,
          };
          const list = groups.get(norm);
          if (list) list.push(item);
          else groups.set(norm, [item]);
        }
      }
    }

    const clusters = Array.from(groups.entries())
      .filter(([, items]) => items.length > 1)
      .map(([signature, items]) => {
        // Recommend keeping the richest record
        const sorted = [...items].sort((a, b) => {
          const score = (x: DuplicateItem) =>
            (x.hasBilingual ? 40 : 0) +
            (x.hasAll4Exp ? 30 : 0) +
            (x.subtopic ? 15 : 0) +
            Math.min(x.expLength / 20, 15);
          return score(b) - score(a);
        });
        return {
          signature: signature.slice(0, 120),
          recommendedKeepId: sorted[0].id,
          items: sorted,
        };
      })
      .sort((a, b) => b.items.length - a.items.length);

    const extraRows = clusters.reduce((acc, c) => acc + (c.items.length - 1), 0);

    return NextResponse.json({
      success: true,
      scanned,
      clusterCount: clusters.length,
      extraRows,
      clusters,
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Duplicate scan failed." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Supabase service key missing." }, { status: 500 });
  }

  try {
    const body = (await request.json()) as {
      action?: string;
      keepId?: string;
      dropIds?: string[];
    };
    const keepId = String(body.keepId || "").trim();
    const dropIds = Array.isArray(body.dropIds)
      ? Array.from(new Set(body.dropIds.map((x) => String(x || "").trim()).filter((id) => id && id !== keepId)))
      : [];

    if (body.action !== "merge" || !keepId || dropIds.length === 0) {
      return NextResponse.json(
        { success: false, error: "Invalid merge request (keepId and dropIds required)." },
        { status: 400 }
      );
    }

    const { data: rows, error: fetchErr } = await supabase
      .from("content")
      .select("id,title,metadata")
      .eq("content_type", "pyq")
      .in("id", [keepId, ...dropIds]);

    if (fetchErr) throw new Error(fetchErr.message);
    const keepRow = (rows || []).find((r) => String(r.id) === keepId);
    if (!keepRow) {
      return NextResponse.json({ success: false, error: "Keep record not found." }, { status: 404 });
    }
    const dropRows = (rows || []).filter((r) => dropIds.includes(String(r.id)));
    const mergedMeta: Record<string, unknown> = {
      ...((keepRow.metadata && typeof keepRow.metadata === "object" ? keepRow.metadata : {}) as Record<string, unknown>),
    };

    // Preserve richest bilingual / explanation / subtopic fields from dropped rows
    for (const dr of dropRows) {
      const m = (dr.metadata && typeof dr.metadata === "object" ? dr.metadata : {}) as Record<string, unknown>;
      if (!String(mergedMeta.question_or || "").trim() && String(m.question_or || "").trim()) {
        mergedMeta.question_or = m.question_or;
      }
      if (!Array.isArray(mergedMeta.options_or) && Array.isArray(m.options_or) && m.options_or.length === 4) {
        mergedMeta.options_or = m.options_or;
      }
      if (!String(mergedMeta.subtopic || "").trim() && String(m.subtopic || m.subTopic || "").trim()) {
        mergedMeta.subtopic = String(m.subtopic || m.subTopic).trim();
      }
      const curExp = String(mergedMeta.explanation || "").trim();
      const altExp = String(m.explanation || "").trim();
      if (altExp.length > curExp.length + 10) {
        mergedMeta.explanation = altExp;
      }
      if (!hasFourOptExps(mergedMeta) && hasFourOptExps(m)) {
        mergedMeta.optionExplanations = m.optionExplanations;
      }
    }

    const { error: upErr } = await supabase
      .from("content")
      .update({ metadata: mergedMeta })
      .eq("id", keepId)
      .eq("content_type", "pyq");
    if (upErr) throw new Error(upErr.message);

    const { error: delErr } = await supabase
      .from("content")
      .delete()
      .eq("content_type", "pyq")
      .in("id", dropIds);
    if (delErr) throw new Error(delErr.message);

    invalidatePyqBankCache();
    revalidatePath("/");
    revalidatePath("/pyq");

    return NextResponse.json({
      success: true,
      keptId: keepId,
      deletedCount: dropIds.length,
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Merge failed." },
      { status: 500 }
    );
  }
}
