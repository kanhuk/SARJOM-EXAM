import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import {
  getCandidatePreferences,
  saveCandidatePreferences,
  addExamPreference,
  removeExamPreference,
} from "@/lib/sarjom-core/preferences";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getSupabaseClients() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, ""));
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !anonKey) {
    throw new Error("Supabase configuration missing.");
  }

  const publicClient = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  const adminClient = serviceKey
    ? createClient(url, serviceKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      })
    : null;

  return { publicClient, adminClient };
}

async function resolveAuthenticatedUser(request: NextRequest) {
  const authorization = request.headers.get("authorization") || "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;

  const token = match[1].trim();
  const { publicClient, adminClient } = getSupabaseClients();
  const { data, error } = await publicClient.auth.getUser(token);
  if (error || !data.user) return null;

  return { user: data.user, token, adminClient };
}

function sanitizeIds(ids: unknown): string[] | null {
  if (!Array.isArray(ids) || ids.length > 100) return null;
  const clean = Array.from(
    new Set(
      ids
        .filter((id): id is string => typeof id === "string")
        .map((id) => id.trim())
        .filter(Boolean)
    )
  );
  return clean;
}

async function persistToSupabaseMetadata(
  userId: string,
  existingMeta: Record<string, unknown>,
  selectedExamIds: string[],
  adminClient: ReturnType<typeof getSupabaseClients>["adminClient"]
) {
  if (adminClient) {
    await adminClient.auth.admin.updateUserById(userId, {
      user_metadata: {
        ...existingMeta,
        target_exams: selectedExamIds,
        target_exam: selectedExamIds[0] || "",
      },
    });
  }
  try {
    await saveCandidatePreferences(userId, selectedExamIds);
  } catch {
    // Ignore read-only filesystem on serverless; Supabase metadata already persisted
  }
}

export async function GET(request: NextRequest) {
  try {
    const auth = await resolveAuthenticatedUser(request);
    if (!auth) {
      return NextResponse.json(
        { error: "Unauthorized. Please login." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    const metaList = Array.isArray(auth.user.user_metadata?.target_exams)
      ? (auth.user.user_metadata.target_exams as unknown[]).filter(
          (id): id is string => typeof id === "string" && id.trim().length > 0
        )
      : [];

    if (metaList.length > 0) {
      return NextResponse.json(
        { success: true, selectedExamIds: metaList },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const fallbackIds = await getCandidatePreferences(auth.user.id).catch(() => []);
    return NextResponse.json(
      { success: true, selectedExamIds: fallbackIds },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("GET preferences error:", error);
    return NextResponse.json({ error: "Failed to load preferences" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await resolveAuthenticatedUser(request);
    if (!auth) {
      return NextResponse.json(
        { error: "Unauthorized. Please login." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const input = body as Record<string, unknown>;
    const existingMeta = (auth.user.user_metadata || {}) as Record<string, unknown>;
    const currentMetaIds = Array.isArray(existingMeta.target_exams)
      ? (existingMeta.target_exams as unknown[]).filter(
          (id): id is string => typeof id === "string" && id.trim().length > 0
        )
      : [];

    if (input.action === "set") {
      const selectedExamIds = sanitizeIds(input.selectedExamIds);
      if (!selectedExamIds) {
        return NextResponse.json({ error: "Invalid exam selection list." }, { status: 400 });
      }
      await persistToSupabaseMetadata(auth.user.id, existingMeta, selectedExamIds, auth.adminClient);
      return NextResponse.json(
        { success: true, selectedExamIds },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    if ((input.action === "add" || input.action === "remove") && typeof input.examId === "string") {
      const examId = input.examId.trim();
      if (!examId) {
        return NextResponse.json({ error: "Exam ID is required." }, { status: 400 });
      }

      let nextIds: string[];
      if (input.action === "add") {
        nextIds = Array.from(new Set([...currentMetaIds, examId]));
        await addExamPreference(auth.user.id, examId).catch(() => {});
      } else {
        nextIds = currentMetaIds.filter((id) => id !== examId);
        await removeExamPreference(auth.user.id, examId).catch(() => {});
      }

      await persistToSupabaseMetadata(auth.user.id, existingMeta, nextIds, auth.adminClient);
      return NextResponse.json(
        { success: true, selectedExamIds: nextIds },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("POST preferences error:", error);
    return NextResponse.json({ error: "Failed to save preferences" }, { status: 500 });
  }
}
