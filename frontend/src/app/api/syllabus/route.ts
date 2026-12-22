import { NextResponse } from "next/server";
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

export async function GET() {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: true, records: [] }, { status: 200 });
  }

  try {
    const records: Array<Record<string, unknown>> = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await supabase
        .from("content")
        .select("id,title,description,metadata")
        .eq("content_type", "syllabus")
        .eq("status", "published")
        .range(from, from + 999);

      if (error || !data || data.length === 0) break;
      records.push(...data);
      if (data.length < 1000) break;
    }
    return NextResponse.json({ success: true, records }, { status: 200 });
  } catch {
    return NextResponse.json({ success: true, records: [] }, { status: 200 });
  }
}