import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { DEFAULT_SITE_DESIGN } from "@/lib/siteDesign";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, ""));
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return NextResponse.json({ success: true, design: DEFAULT_SITE_DESIGN });
  }

  const supabase = createClient(url, key);
  const { data } = await supabase
    .from("content")
    .select("metadata, updated_at")
    .eq("id", "site-design-live")
    .maybeSingle();

  if (!data?.metadata) {
    return NextResponse.json({ success: true, design: DEFAULT_SITE_DESIGN });
  }

  const merged = {
    ...DEFAULT_SITE_DESIGN,
    ...data.metadata,
    theme: { ...DEFAULT_SITE_DESIGN.theme, ...(data.metadata.theme || {}) },
    text: { ...DEFAULT_SITE_DESIGN.text, ...(data.metadata.text || {}) },
    sections: { ...DEFAULT_SITE_DESIGN.sections, ...(data.metadata.sections || {}) },
    navigation: { ...DEFAULT_SITE_DESIGN.navigation, ...(data.metadata.navigation || {}) },
    updatedAt: data.updated_at,
  };

  return NextResponse.json({ success: true, design: merged });
}