import { NextRequest, NextResponse } from "next/server";
import { isValidAdminSession } from "@/lib/admin-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabaseRest() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, "").replace(/\/+$/, "");
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ""
  ).trim();
  const headers: Record<string, string> = {
    apikey: key,
    "Content-Type": "application/json",
  };
  if (key.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${key}`;
  }
  return { url, key, headers };
}

export async function GET(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const { url, key, headers } = getSupabaseRest();
  if (!url || !key) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const res = await fetch(
    `${url}/rest/v1/content?content_type=eq.question_report&select=*&order=updated_at.desc&limit=200`,
    { headers, cache: "no-store" }
  );

  if (!res.ok) {
    const errText = await res.text();
    return NextResponse.json({ success: false, error: errText || "Failed to load reports." }, { status: 500 });
  }
  const data = await res.json();
  return NextResponse.json({ success: true, records: Array.isArray(data) ? data : [] }, { status: 200 });
}

export async function PATCH(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const { url, key, headers } = getSupabaseRest();
  if (!url || !key) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const body = await request.json();
  const id = String(body?.id ?? "").trim();
  const status = String(body?.status ?? "resolved").trim();
  if (!id) return NextResponse.json({ success: false, error: "Report ID required." }, { status: 400 });

  const getRes = await fetch(`${url}/rest/v1/content?id=eq.${encodeURIComponent(id)}&select=*`, {
    headers,
    cache: "no-store",
  });
  const rows = getRes.ok ? await getRes.json() : [];
  const existing = Array.isArray(rows) ? rows[0] : null;
  const nextMeta = { ...(existing?.metadata ?? {}), reportStatus: status, resolvedAt: new Date().toISOString() };

  const res = await fetch(`${url}/rest/v1/content?id=eq.${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers,
    body: JSON.stringify({ status, updated_at: new Date().toISOString(), metadata: nextMeta }),
  });

  if (!res.ok) {
    const errText = await res.text();
    return NextResponse.json({ success: false, error: errText }, { status: 500 });
  }
  return NextResponse.json({ success: true }, { status: 200 });
}

export async function DELETE(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const { url, key, headers } = getSupabaseRest();
  if (!url || !key) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.trim();
  if (!id) return NextResponse.json({ success: false, error: "Report ID required." }, { status: 400 });

  const res = await fetch(
    `${url}/rest/v1/content?id=eq.${encodeURIComponent(id)}&content_type=eq.question_report`,
    { method: "DELETE", headers }
  );
  if (!res.ok) {
    const errText = await res.text();
    return NextResponse.json({ success: false, error: errText }, { status: 500 });
  }
  return NextResponse.json({ success: true }, { status: 200 });
}
