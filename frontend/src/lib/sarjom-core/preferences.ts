import { createClient } from "@supabase/supabase-js";

const memoryPrefs = new Map<string, string[]>();

function normalizeIds(ids: unknown): string[] {
  if (!Array.isArray(ids)) return [];
  return Array.from(
    new Set(
      ids
        .filter((v): v is string => typeof v === "string")
        .map((v) => v.trim())
        .filter(Boolean)
    )
  );
}

function getSupabaseAdmin() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, ""));
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

export async function getCandidatePreferences(userId: string): Promise<string[]> {
  const admin = getSupabaseAdmin();
  if (admin) {
    try {
      const { data, error } = await admin.auth.admin.getUserById(userId);
      if (!error && data?.user) {
        const meta = (data.user.user_metadata || {}) as Record<string, unknown>;
        if (Array.isArray(meta.selected_exam_ids)) {
          const clean = normalizeIds(meta.selected_exam_ids);
          memoryPrefs.set(userId, clean);
          return clean;
        }
      }
    } catch {
      // Fall back to memory cache
    }
  }
  return memoryPrefs.get(userId) ?? [];
}

export async function saveCandidatePreferences(userId: string, prefs: unknown): Promise<string[]> {
  const rawList = Array.isArray(prefs)
    ? prefs
    : prefs && typeof prefs === "object"
      ? (prefs as Record<string, unknown>).selectedExamIds
      : [];
  const next = normalizeIds(rawList);
  memoryPrefs.set(userId, next);

  const admin = getSupabaseAdmin();
  if (admin) {
    const { data: existing } = await admin.auth.admin.getUserById(userId);
    const currentMeta =
      existing?.user?.user_metadata && typeof existing.user.user_metadata === "object"
        ? (existing.user.user_metadata as Record<string, unknown>)
        : {};

    const { error } = await admin.auth.admin.updateUserById(userId, {
      user_metadata: {
        ...currentMeta,
        selected_exam_ids: next,
      },
    });
    if (error) {
      throw new Error(error.message);
    }
  }

  return next;
}

export async function addExamPreference(userId: string, examId: string): Promise<string[]> {
  const current = await getCandidatePreferences(userId);
  const next = Array.from(new Set([...current, examId.trim()].filter(Boolean)));
  return saveCandidatePreferences(userId, next);
}

export async function removeExamPreference(userId: string, examId: string): Promise<string[]> {
  const current = await getCandidatePreferences(userId);
  const next = current.filter((id) => id !== examId.trim());
  return saveCandidatePreferences(userId, next);
}

export async function getPreferences(userId?: string) {
  return userId ? getCandidatePreferences(userId) : [];
}

export async function savePreferences(pref: unknown) {
  return pref;
}

export default {
  getCandidatePreferences,
  saveCandidatePreferences,
  addExamPreference,
  removeExamPreference,
  getPreferences,
  savePreferences,
};
