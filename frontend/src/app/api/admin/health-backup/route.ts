import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import { buildAutoOptionExplanations } from "@/lib/rawQuestionParser";
import { ALL_PYQ_DATASETS, ALL_CATALOG_PYQ_QUESTIONS } from "@/data/pyqMasterRegistry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabase() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, ""));
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function GET(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const { data, error } = await supabase.from("content").select("*").order("updated_at", { ascending: false });
  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });

  const rows = data ?? [];
  const pyqRows = rows.filter((r) => r.content_type === "pyq");
  const mockRows = rows.filter((r) => r.content_type === "mock");

  const incompletePyqs = pyqRows.filter((r) => {
    const exp = r.metadata?.optionExplanations;
    return !Array.isArray(exp) || exp.length < 4 || exp.some((x: unknown) => !String(x || "").trim());
  });

  return NextResponse.json({
    success: true,
    audit: {
      totalDbRecords: rows.length,
      dbPyqCount: pyqRows.length,
      catalogDatasetCount: ALL_PYQ_DATASETS.length,
      catalogQuestionCount: ALL_CATALOG_PYQ_QUESTIONS.length,
      dbMockCount: mockRows.length,
      incompleteOptionExpCount: incompletePyqs.length,
    },
    backupPayload: rows,
  });
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const body = await request.json();
  const action = String(body?.action || "");

  if (action === "autofix_explanations") {
    const { data } = await supabase.from("content").select("*").eq("content_type", "pyq");
    const rows = data ?? [];
    let fixedCount = 0;

    for (const r of rows) {
      const m = r.metadata || {};
      const opts = Array.isArray(m.options) ? m.options.map(String) : [];
      const exp = Array.isArray(m.optionExplanations) ? m.optionExplanations : [];
      if (opts.length === 4 && (exp.length < 4 || exp.some((x: unknown) => !String(x || "").trim()))) {
        const auto = buildAutoOptionExplanations(opts, Number(m.answerIndex ?? 0), String(m.explanation || ""));
        await supabase
          .from("content")
          .update({
            metadata: { ...m, optionExplanations: auto },
            updated_at: new Date().toISOString(),
          })
          .eq("id", r.id);
        fixedCount++;
      }
    }

    return NextResponse.json({ success: true, fixedCount });
  }

  if (action === "restore_backup" && Array.isArray(body?.records)) {
    const valid = body.records.filter((r: Record<string, unknown>) => r && typeof r.id === "string" && r.content_type);
    if (valid.length === 0) {
      return NextResponse.json({ success: false, error: "No valid records in backup JSON." }, { status: 400 });
    }
    const { error } = await supabase.from("content").upsert(valid, { onConflict: "id" });
    if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    return NextResponse.json({ success: true, restoredCount: valid.length });
  }

  return NextResponse.json({ success: false, error: "Unknown action." }, { status: 400 });
}