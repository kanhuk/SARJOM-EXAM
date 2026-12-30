import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import {
  loadPyqBankFromSupabase,
  previewNotePyqSync,
  searchPyqBank,
  upsertInlineToken,
  type SyncSectionLike,
} from "@/lib/notes-pyq-sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabase() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "").trim();
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function GET(req: NextRequest) {
  if (!isValidAdminSession(req)) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }
  const q = (req.nextUrl.searchParams.get("q") || "").trim();
  const forceRefresh = req.nextUrl.searchParams.get("refresh") === "1";
  if (q.length < 2) {
    return NextResponse.json({ success: true, results: [] });
  }
  const supabase = getSupabase();
  const bankRes = await loadPyqBankFromSupabase(supabase, { forceRefresh });
  const results = searchPyqBank(q, bankRes.bank, 15);
  return NextResponse.json({
    success: true,
    bankSource: bankRes.source,
    bankCount: bankRes.count,
    warning: bankRes.warning,
    results,
  });
}

export async function POST(req: NextRequest) {
  if (!isValidAdminSession(req)) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json()) as {
    mode?: "preview" | "apply" | "apply-exact" | "override";
    noteId?: string;
    threshold?: number;
    forceRefresh?: boolean;
    sectionEdits?: Array<{
      sectionIndex: number;
      action: "add" | "replace" | "remove" | "lock" | "unlock";
      pyqId?: string;
      label?: string;
      targetId?: string;
    }>;
  };

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json(
      { success: false, error: "Supabase service key missing" },
      { status: 500 }
    );
  }

  const bankRes = await loadPyqBankFromSupabase(supabase, {
    forceRefresh: Boolean(body.forceRefresh),
  });
  const bank = bankRes.bank;
  const bankMap = new Map(bank.map((b) => [b.id, b]));

  let query = supabase
    .from("content")
    .select("id,title,metadata")
    .eq("content_type", "study_note")
    .order("title", { ascending: true })
    .limit(500);

  if (body.noteId) query = query.eq("id", body.noteId);

  const { data: rows, error } = await query;
  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }

  const mode = body.mode || "preview";
  const threshold = Number(body.threshold ?? 4);
  const usedIds = new Set<string>();
  const report: Array<Record<string, unknown>> = [];

  for (const row of rows || []) {
    const meta = (row.metadata && typeof row.metadata === "object"
      ? row.metadata
      : {}) as Record<string, unknown>;
    const subject = String(meta.subject || "");
    const topic = String(meta.topic || row.title || "");
    const sections = Array.isArray(meta.sections)
      ? (meta.sections as SyncSectionLike[]).map((s) => ({ ...s }))
      : [];

    const { previews } = previewNotePyqSync({
      subject,
      topic,
      sections,
      bank,
      threshold,
      usedIds,
    });

    if (mode === "preview") {
      report.push({ noteId: row.id, title: row.title, subject, topic, previews });
      continue;
    }

    let changed = false;

    if (mode === "apply" || mode === "apply-exact") {
      for (const p of previews) {
        if (p.locked || !p.suggestion) continue;
        if (mode === "apply-exact" && p.suggestion.matchType === "keyword") continue;
        sections[p.sectionIndex].body = upsertInlineToken(
          String(sections[p.sectionIndex].body || ""),
          "add",
          { pyqId: p.suggestion.pyqId, label: p.suggestion.label }
        );
        changed = true;
      }
    }

    if (mode === "override" && Array.isArray(body.sectionEdits)) {
      for (const edit of body.sectionEdits) {
        const sec = sections[edit.sectionIndex];
        if (!sec) continue;
        if (edit.action === "lock") {
          sec.manualOverride = true;
          changed = true;
          continue;
        }
        if (edit.action === "unlock") {
          sec.manualOverride = false;
          changed = true;
          continue;
        }
        if (edit.pyqId && !bankMap.has(edit.pyqId) && edit.action !== "remove") {
          return NextResponse.json(
            { success: false, error: `Invalid pyqId: ${edit.pyqId}` },
            { status: 400 }
          );
        }
        const bankItem = edit.pyqId ? bankMap.get(edit.pyqId) : undefined;
        const label =
          edit.label ||
          (bankItem ? `PYQ · ${bankItem.examName} ${bankItem.year}`.trim() : "PYQ");

        sec.body = upsertInlineToken(String(sec.body || ""), edit.action, {
          pyqId: edit.pyqId,
          label,
          targetId: edit.targetId,
        });
        sec.manualOverride = true;
        changed = true;
      }
    }

    if (changed) {
      const history = Array.isArray(meta.pyqSyncHistory) ? meta.pyqSyncHistory.slice(-4) : [];
      history.push({ at: new Date().toISOString(), mode, sections });

      const { error: upErr } = await supabase
        .from("content")
        .update({ metadata: { ...meta, sections, pyqSyncHistory: history } })
        .eq("id", row.id);

      if (upErr) {
        return NextResponse.json({ success: false, error: upErr.message }, { status: 500 });
      }
    }

    const refreshed = previewNotePyqSync({
      subject,
      topic,
      sections,
      bank,
      threshold,
      usedIds: new Set(),
    });
    report.push({
      noteId: row.id,
      title: row.title,
      subject,
      topic,
      changed,
      previews: refreshed.previews,
    });
  }

  return NextResponse.json({
    success: true,
    mode,
    count: report.length,
    bankSource: bankRes.source,
    bankCount: bankRes.count,
    warning: bankRes.warning,
    report,
  });
}
