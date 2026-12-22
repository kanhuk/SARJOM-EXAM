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
  return createClient(url, key);
}

export async function GET(req: NextRequest) {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: true, records: [], total: 0 }, { status: 200 });
  }

  const { searchParams } = new URL(req.url);
  const exam = searchParams.get("exam")?.trim() || "";
  const year = searchParams.get("year")?.trim() || "";
  const paper = searchParams.get("paper")?.trim() || "";
  const pageParam = searchParams.get("page");
  const limitParam = searchParams.get("limit");

  const usePagination = Boolean(pageParam || limitParam || exam || year || paper);

  try {
    // 1. Filtered / Paginated mode (super fast)
    if (usePagination) {
      const page = Math.max(1, parseInt(pageParam || "1", 10) || 1);
      const limit = Math.min(200, Math.max(1, parseInt(limitParam || "50", 10) || 50));
      const from = (page - 1) * limit;
      const to = from + limit - 1;

      let query = supabase
        .from("content")
        .select("id,title,metadata", { count: "exact" })
        .eq("content_type", "pyq")
        .eq("status", "published");

      if (exam) query = query.eq("metadata->>examName", exam);
      if (year) query = query.eq("metadata->>year", year);
      if (paper) query = query.eq("metadata->>paper", paper);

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
        { status: 200 }
      );
    }

    // 2. Legacy mode: return all rows when no query params are passed
    const records: Array<Record<string, unknown>> = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await supabase
        .from("content")
        .select("id,title,metadata")
        .eq("content_type", "pyq")
        .eq("status", "published")
        .range(from, from + 999);

      if (error || !data || data.length === 0) break;
      records.push(...data);
      if (data.length < 1000) break;
    }

    return NextResponse.json({ success: true, records, total: records.length }, { status: 200 });
  } catch {
    return NextResponse.json({ success: true, records: [], total: 0 }, { status: 200 });
  }
}