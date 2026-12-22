import { revalidatePath } from "next/cache";
﻿import { randomUUID } from "node:crypto";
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

  const { data, error } = await supabase
    .from("content")
    .select("*")
    .eq("content_type", "syllabus")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, records: data ?? [] }, { status: 200 });
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    revalidatePath("/"); revalidatePath("/exams"); revalidatePath("/sitemap.xml");
      return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const body = await request.json();
  const examName = String(body?.examName ?? "").trim();
  const conductingBody = String(body?.conductingBody ?? "OPSC / OSSC").trim();
  const stateCode = String(body?.stateCode ?? "OD").trim().toUpperCase();
  const summary = String(body?.summary ?? "").trim();
  const topicsRaw = String(body?.topicsText ?? "").trim();

  if (!examName) {
    return NextResponse.json({ success: false, error: "Exam name is required." }, { status: 400 });
  }

  const topics = topicsRaw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const id = typeof body?.id === "string" && body.id.trim() ? body.id.trim() : `syllabus-${randomUUID()}`;
  const now = new Date().toISOString();

  const row = {
    id,
    content_type: "syllabus",
    title: `${examName} Complete Syllabus`,
    description: summary || `Official syllabus and topic breakdown for ${examName}.`,
    status: "published",
    metadata: {
      examName,
      conductingBody,
      stateCode,
      summary,
      topics,
    },
  };

  const { error } = await supabase.from("content").upsert(row, { onConflict: "id" });
  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, record: row }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    revalidatePath("/"); revalidatePath("/exams"); revalidatePath("/sitemap.xml");
      return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.trim();
  if (!id) return NextResponse.json({ success: false, error: "Syllabus ID required." }, { status: 400 });

  const { error } = await supabase.from("content").delete().eq("id", id).eq("content_type", "syllabus");
  if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  return NextResponse.json({ success: true }, { status: 200 });
}