import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";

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

  const { data } = await supabase
    .from("content")
    .select("*")
    .eq("id", "site-home-config")
    .maybeSingle();

  return NextResponse.json({
    success: true,
    config: data?.metadata ?? {
      announcementEnabled: true,
      announcementText: "OPSC ASO & Odisha Police SI Verified PYQ & CBT Mock Series Now Live!",
      featuredExamTag: "Odisha Police SI & OPSC ASO",
      maintenanceMode: false,
    },
  });
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const body = await request.json();
  const now = new Date().toISOString();

  const row = {
    id: "site-home-config",
    content_type: "site_config",
    title: "Home Page Configuration",
    description: String(body?.announcementText ?? ""),
    category: "CONFIG",
    status: "published",
    updated_at: now,
    metadata: {
      announcementEnabled: Boolean(body?.announcementEnabled),
      announcementText: String(body?.announcementText ?? "").trim(),
      featuredExamTag: String(body?.featuredExamTag ?? "").trim(),
      maintenanceMode: Boolean(body?.maintenanceMode),
    },
  };

  const { error } = await supabase.from("content").upsert(row, { onConflict: "id" });
  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });

  return NextResponse.json({ success: true, config: row.metadata });
}