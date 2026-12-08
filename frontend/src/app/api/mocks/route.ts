import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { SYNCED_ADMIN_MOCK_PAPERS } from "@/data/syncedAdminMockBank";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[﻿s]+|[s]+$/g, "");
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function GET() {
  const supabase = getSupabase();
  let dbRecords: Array<{ id: string; title: string; description?: string; metadata?: Record<string, unknown> }> = [];

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("content")
        .select("id,title,description,status,metadata")
        .eq("content_type", "mock")
        .order("created_at", { ascending: false })
        .limit(200);

      if (!error && Array.isArray(data)) {
        dbRecords = data.filter((row) => !row.status || row.status === "published");
      }
    } catch {}
  }

  const seenKeys = new Set(
    dbRecords.map((r) => {
      const meta = (r.metadata || {}) as { exam?: string; title?: string };
      return `${String(meta.exam || "").trim().toLowerCase()}::${String(meta.title || r.title || "").trim().toLowerCase()}`;
    })
  );

  const syncedFallback = SYNCED_ADMIN_MOCK_PAPERS.filter((m) => {
    const key = `${String(m.exam || "").trim().toLowerCase()}::${String(m.title || "").trim().toLowerCase()}`;
    if (seenKeys.has(key)) return false;
    seenKeys.add(key);
    return true;
  }).map((m) => ({
    id: m.id,
    title: m.title,
    description: m.subtitle,
    metadata: m,
  }));

  return NextResponse.json(
    { success: true, records: [...dbRecords, ...syncedFallback] },
    { status: 200 }
  );
}
