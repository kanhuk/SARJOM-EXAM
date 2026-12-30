import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import { SYNCED_ADMIN_PYQ_DATASETS } from "@/data/syncedAdminPyqBank";
import { SYNCED_ADMIN_MOCK_PAPERS } from "@/data/syncedAdminMockBank";
import type { PyqDatasetEntry } from "@/data/pyqMasterRegistry";
import type { MockPaperItem } from "@/data/mockCatalog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GITHUB_OWNER = "kanhuk";
const GITHUB_REPO = "SARJOM-EXAM";
const GITHUB_SYNC_BRANCH = "content-sync";

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, "");
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

async function githubRequest(endpoint: string, token: string, init?: RequestInit) {
  const res = await fetch(`https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}${endpoint}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });
  const text = await res.text();
  let json: any = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { raw: text };
  }
  if (!res.ok) {
    throw new Error(json?.message || `GitHub API error (${res.status})`);
  }
  return json;
}

async function ensureContentSyncBranch(token: string) {
  const mainRef = await githubRequest("/git/ref/heads/main", token);
  const mainSha = mainRef?.object?.sha;
  if (!mainSha) return "main";

  const checkRes = await fetch(
    `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/git/ref/heads/${GITHUB_SYNC_BRANCH}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
    }
  );

  if (checkRes.status === 404) {
    await githubRequest("/git/refs", token, {
      method: "POST",
      body: JSON.stringify({
        ref: `refs/heads/${GITHUB_SYNC_BRANCH}`,
        sha: mainSha,
      }),
    });
  } else if (checkRes.ok) {
    await githubRequest(`/git/refs/heads/${GITHUB_SYNC_BRANCH}`, token, {
      method: "PATCH",
      body: JSON.stringify({ sha: mainSha, force: true }),
    });
  }

  return GITHUB_SYNC_BRANCH;
}

async function mergeContentSyncToMain(token: string) {
  await githubRequest("/merges", token, {
    method: "POST",
    body: JSON.stringify({
      base: "main",
      head: GITHUB_SYNC_BRANCH,
      commit_message: "chore(sync): auto-merge content-sync into main",
    }),
  });
}

export async function GET(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({
      success: true,
      pyqCount: 0,
      mockCount: 0,
      githubConfigured: Boolean(process.env.GITHUB_TOKEN),
    });
  }

  const [{ count: pyqCount }, { count: mockCount }] = await Promise.all([
    supabase.from("content").select("id", { count: "exact", head: true }).eq("content_type", "pyq"),
    supabase.from("content").select("id", { count: "exact", head: true }).eq("content_type", "mock"),
  ]);

  return NextResponse.json({
    success: true,
    pyqCount: pyqCount ?? 0,
    mockCount: mockCount ?? 0,
    githubConfigured: Boolean(process.env.GITHUB_TOKEN),
  });
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }
  return NextResponse.json(
    {
      success: false,
      disabled: true,
      error: "Destructive GitHub sync & clear is disabled because Supabase is the primary live database. Use Health & JSON Backup (/admin/tools) for safe read-only backups.",
    },
    { status: 410 }
  );
}
