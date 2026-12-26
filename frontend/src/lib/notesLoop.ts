"use client";

export interface SavedNoteItem {
  id: string;
  moduleSlug: string;
  title: string;
  detail: string;
  examTag?: string;
  savedAt: string;
}

const BOOKMARKS_KEY = "sarjom_notes_bookmarks_v1";
const MISTAKES_KEY = "sarjom_notes_mistakes_v1";

function readList(key: string): SavedNoteItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeList(key: string, items: SavedNoteItem[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(items.slice(0, 200)));
  } catch {}
}

export function getBookmarks(): SavedNoteItem[] {
  return readList(BOOKMARKS_KEY);
}

export function toggleBookmark(item: Omit<SavedNoteItem, "savedAt">): boolean {
  const list = readList(BOOKMARKS_KEY);
  const exists = list.some((x) => x.id === item.id);
  const next = exists
    ? list.filter((x) => x.id !== item.id)
    : [{ ...item, savedAt: new Date().toISOString() }, ...list];
  writeList(BOOKMARKS_KEY, next);
  return !exists;
}

export function getMistakes(): SavedNoteItem[] {
  return readList(MISTAKES_KEY);
}

export function recordMistake(item: Omit<SavedNoteItem, "savedAt">) {
  const list = readList(MISTAKES_KEY).filter((x) => x.id !== item.id);
  writeList(MISTAKES_KEY, [{ ...item, savedAt: new Date().toISOString() }, ...list]);
}

export function clearMistake(id: string) {
  writeList(MISTAKES_KEY, readList(MISTAKES_KEY).filter((x) => x.id !== id));
}
