import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { DEFAULT_HOME_CONFIG } from "@/lib/homeConfigDefaults";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, "");
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return NextResponse.json({ success: true, config: DEFAULT_HOME_CONFIG });
  }

  try {
    const supabase = createClient(url, key);
    const { data } = await supabase
      .from("content")
      .select("metadata")
      .eq("id", "site-home-config")
      .maybeSingle();

    return NextResponse.json({
      success: true,
      config: { ...DEFAULT_HOME_CONFIG, ...(data?.metadata || {}) },
    });
  } catch {
    return NextResponse.json({ success: true, config: DEFAULT_HOME_CONFIG });
  }
}
