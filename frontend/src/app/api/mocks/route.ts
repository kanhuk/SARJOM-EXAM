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
    const { data, error } = await supabase
      .from("content")
      .select("id,title,description,metadata")
      .eq("content_type", "mock")
      .eq("status", "published")
      .order("updated_at", { ascending: false })
      .limit(200);

    if (error || !data) {
      return NextResponse.json({ success: true, records: [] }, { status: 200 });
    }
    return NextResponse.json({ success: true, records: data }, { status: 200 });
  } catch {
    return NextResponse.json({ success: true, records: [] }, { status: 200 });
  }
}
