import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, "");
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

function escapeIlike(v: string) {
  return v.replace(/[%_\\]/g, "\\$&");
}

export async function GET(req: NextRequest) {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: true, records: [], total: 0 }, { status: 200 });
  }

  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("mode")?.trim() || "";
  const exam = searchParams.get("exam")?.trim() || "";
  const year = searchParams.get("year")?.trim() || "";
  const paper = searchParams.get("paper")?.trim() || "";
  const pageParam = searchParams.get("page");
  const limitParam = searchParams.get("limit");
  const fetchAll = searchParams.get("all") === "1";

  try {
    if (mode === "facets") {
      const { data: rpcData, error: rpcError } = await supabase.rpc("get_pyq_facets", {
        p_exam: exam || null,
      });

      if (!rpcError && rpcData && typeof rpcData === "object") {
        return NextResponse.json(
          { success: true, mode: "facets", ...(rpcData as Record<string, unknown>) },
          {
            status: 200,
            headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600" },
          }
        );
      }

      const examCounts: Record<string, number> = {};
      const yearCounts: Record<string, number> = {};
      const paperCounts: Record<string, number> = {};
      let total = 0;

      for (let from = 0; ; from += 1000) {
        let q = supabase
          .from("content")
          .select("metadata")
          .eq("content_type", "pyq")
          .eq("status", "published")
          .order("id", { ascending: true })
          .range(from, from + 999);

        if (exam) q = q.ilike("metadata->>examName", `%${escapeIlike(exam)}%`);
        const { data, error } = await q;
        if (error || !data || data.length === 0) break;

        for (const row of data) {
          total += 1;
          const meta = (row.metadata || {}) as Record<string, unknown>;
          const ex = String(meta.examName || "").trim();
          const yr = String(meta.year || "").trim();
          const pp = String(meta.paper || "").trim();
          if (ex) examCounts[ex] = (examCounts[ex] || 0) + 1;
          if (yr) yearCounts[yr] = (yearCounts[yr] || 0) + 1;
          if (pp) paperCounts[pp] = (paperCounts[pp] || 0) + 1;
        }
        if (data.length < 1000) break;
      }

      return NextResponse.json(
        { success: true, mode: "facets", total, examCounts, yearCounts, paperCounts },
        {
          status: 200,
          headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600" },
        }
      );
    }

    const usePagination = Boolean(pageParam || limitParam || exam || year || paper || !fetchAll);
    if (usePagination) {
      const page = Math.max(1, parseInt(pageParam || "1", 10) || 1);
      const limit = Math.min(200, Math.max(1, parseInt(limitParam || "50", 10) || 50));
      const from = (page - 1) * limit;
      const to = from + limit - 1;

      let query = supabase
        .from("content")
        .select("id,title,metadata", { count: "exact" })
        .eq("content_type", "pyq")
        .eq("status", "published")
        .order("id", { ascending: true });

      if (exam) query = query.ilike("metadata->>examName", `%${escapeIlike(exam)}%`);
      if (year) query = query.ilike("metadata->>year", `%${escapeIlike(year)}%`);
      if (paper) query = query.ilike("metadata->>paper", `%${escapeIlike(paper)}%`);

      const { data, error, count } = await query.range(from, to);
      if (error) {
        return NextResponse.json({ success: false, error: error.message, records: [] }, { status: 500 });
      }

      return NextResponse.json(
        {
          success: true,
          records: data || [],
          total: count ?? (data?.length || 0),
          page,
          limit,
        },
        {
          status: 200,
          headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
        }
      );
    }

    const records: Array<Record<string, unknown>> = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await supabase
        .from("content")
        .select("id,title,metadata")
        .eq("content_type", "pyq")
        .eq("status", "published")
        .order("id", { ascending: true })
        .range(from, from + 999);

      if (error || !data || data.length === 0) break;
      records.push(...data);
      if (data.length < 1000) break;
    }

    return NextResponse.json({ success: true, records, total: records.length }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to load PYQs";
    return NextResponse.json({ success: false, error: message, records: [] }, { status: 500 });
  }
}