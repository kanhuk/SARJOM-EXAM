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

export async function getCandidatePreferences(userId: string): Promise<string[]> {
  return memoryPrefs.get(userId) ?? [];
}

export async function saveCandidatePreferences(userId: string, prefs: any): Promise<string[]> {
  const next = normalizeIds(Array.isArray(prefs) ? prefs : prefs?.selectedExamIds);
  memoryPrefs.set(userId, next);
  return next;
}

export async function addExamPreference(userId: string, examId: string): Promise<string[]> {
  const current = memoryPrefs.get(userId) ?? [];
  const next = Array.from(new Set([...current, examId.trim()].filter(Boolean)));
  memoryPrefs.set(userId, next);
  return next;
}

export async function removeExamPreference(userId: string, examId: string): Promise<string[]> {
  const current = memoryPrefs.get(userId) ?? [];
  const next = current.filter((id) => id !== examId.trim());
  memoryPrefs.set(userId, next);
  return next;
}

export async function getPreferences(userId?: string) {
  return userId ? getCandidatePreferences(userId) : [];
}

export async function savePreferences(pref: any) {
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