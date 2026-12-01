import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import { DEFAULT_SITE_DESIGN } from "@/lib/siteDesign";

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

  const { data: live } = await supabase
    .from("content")
    .select("*")
    .eq("id", "site-design-live")
    .maybeSingle();

  const { data: history } = await supabase
    .from("content")
    .select("id, title, description, updated_at, metadata")
    .eq("content_type", "site_design_version")
    .order("updated_at", { ascending: false })
    .limit(20);

  const design = live?.metadata
    ? {
        ...DEFAULT_SITE_DESIGN,
        ...live.metadata,
        theme: { ...DEFAULT_SITE_DESIGN.theme, ...(live.metadata.theme || {}) },
        text: { ...DEFAULT_SITE_DESIGN.text, ...(live.metadata.text || {}) },
        sections: { ...DEFAULT_SITE_DESIGN.sections, ...(live.metadata.sections || {}) },
        navigation: { ...DEFAULT_SITE_DESIGN.navigation, ...(live.metadata.navigation || {}) },
      }
    : DEFAULT_SITE_DESIGN;

  return NextResponse.json({
    success: true,
    design,
    history: history ?? [],
  });
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const body = await request.json();
  const note = String(body?.note || "Design Update").trim();
  const nextDesign = body?.design;
  if (!nextDesign || typeof nextDesign !== "object") {
    return NextResponse.json({ success: false, error: "Invalid design payload." }, { status: 400 });
  }

  const now = new Date().toISOString();

  // Save live config
  const { error } = await supabase.from("content").upsert(
    {
      id: "site-design-live",
      content_type: "site_design",
      title: "Live Website Design",
      description: note,
      category: "DESIGN",
      status: "published",
      updated_at: now,
      metadata: { ...nextDesign, updatedAt: now },
    },
    { onConflict: "id" }
  );

  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });

  // Save version snapshot for 1-click rollback
  await supabase.from("content").insert({
    id: `design-ver-${randomUUID()}`,
    content_type: "site_design_version",
    title: note,
    description: `Preset: ${nextDesign?.theme?.presetName || "Custom"}`,
    category: "DESIGN_HISTORY",
    status: "archived",
    updated_at: now,
    metadata: nextDesign,
  });

  return NextResponse.json({ success: true, design: nextDesign });
}