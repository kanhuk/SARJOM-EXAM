import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import { DEFAULT_HOME_CONFIG } from "@/lib/homeConfigDefaults";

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

export async function GET(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const { data } = await supabase
    .from("content")
    .select("metadata")
    .eq("id", "site-home-config")
    .maybeSingle();

  return NextResponse.json({
    success: true,
    config: { ...DEFAULT_HOME_CONFIG, ...(data?.metadata || {}) },
  });
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    revalidatePath("/");
      return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const body = await request.json();
  const now = new Date().toISOString();

  const priorityLinks = Array.isArray(body?.priorityLinks)
    ? body.priorityLinks
        .filter((x: any) => x && String(x.label || "").trim() && String(x.href || "").trim())
        .slice(0, 4)
        .map((x: any) => ({
          label: String(x.label).trim(),
          href: String(x.href).trim(),
        }))
    : DEFAULT_HOME_CONFIG.priorityLinks;

  const metadata = {
    announcementEnabled: Boolean(body?.announcementEnabled),
    announcementBadge: String(body?.announcementBadge || "LIVE").trim().toUpperCase(),
    announcementText: String(body?.announcementText ?? "").trim(),
    announcementLink: String(body?.announcementLink || "/pyq").trim(),
    featuredExamTag: String(body?.featuredExamTag ?? "").trim(),
    heroKicker: String(body?.heroKicker ?? DEFAULT_HOME_CONFIG.heroKicker).trim(),
    heroSubtitle: String(body?.heroSubtitle ?? DEFAULT_HOME_CONFIG.heroSubtitle).trim(),
    primaryCtaLabel: String(body?.primaryCtaLabel ?? DEFAULT_HOME_CONFIG.primaryCtaLabel).trim(),
    primaryCtaLink: String(body?.primaryCtaLink ?? DEFAULT_HOME_CONFIG.primaryCtaLink).trim(),
    priorityLinks,
    showNoticeTicker: body?.showNoticeTicker !== false,
    showPriorityStrip: body?.showPriorityStrip !== false,
    showTrustCounters: body?.showTrustCounters !== false,
  };

  const mode = body?.mode === "draft" ? "draft" : "publish";

  const draftRow = {
    id: "site-home-config-draft",
    content_type: "site_config_draft",
    title: "Home Page Configuration (Draft)",
    description: metadata.announcementText,
    status: "draft",
    updated_at: now,
    metadata,
  };

  const { error: draftErr } = await supabase
    .from("content")
    .upsert(draftRow, { onConflict: "id" });
  if (draftErr) {
    return NextResponse.json({ success: false, error: draftErr.message }, { status: 500 });
  }

  if (mode === "publish") {
    const liveRow = {
      id: "site-home-config",
      content_type: "site_config",
      title: "Home Page Configuration",
      description: metadata.announcementText,
      status: "published",
      updated_at: now,
      metadata,
    };

    const { error: liveErr } = await supabase
      .from("content")
      .upsert(liveRow, { onConflict: "id" });
    if (liveErr) {
      return NextResponse.json({ success: false, error: liveErr.message }, { status: 500 });
    }
  }

  return NextResponse.json({ success: true, mode, config: metadata });
}
