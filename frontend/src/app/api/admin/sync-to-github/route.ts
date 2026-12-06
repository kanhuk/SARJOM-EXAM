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

  const githubToken = process.env.GITHUB_TOKEN?.trim();
  if (!githubToken) {
    return NextResponse.json(
      {
        success: false,
        error: "GITHUB_TOKEN is missing in environment variables. Add it in Vercel Project Settings first.",
      },
      { status: 400 }
    );
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Supabase client unavailable." }, { status: 500 });
  }

  try {
    // 1. Fetch all staged PYQ & Mock rows from Supabase content table
    const pyqRows: any[] = [];
    for (let from = 0; from < 5000; from += 1000) {
      const { data, error } = await supabase
        .from("content")
        .select("id,title,metadata")
        .eq("content_type", "pyq")
        .range(from, from + 999);
      if (error) throw new Error(`Supabase PYQ fetch failed: ${error.message}`);
      if (!data || data.length === 0) break;
      pyqRows.push(...data);
      if (data.length < 1000) break;
    }

    const { data: mockRowsData, error: mockErr } = await supabase
      .from("content")
      .select("id,title,description,metadata")
      .eq("content_type", "mock")
      .limit(500);
    if (mockErr) throw new Error(`Supabase Mock fetch failed: ${mockErr.message}`);
    const mockRows = mockRowsData ?? [];

    if (pyqRows.length === 0 && mockRows.length === 0) {
      return NextResponse.json({
        success: true,
        syncedPyqs: 0,
        syncedMocks: 0,
        message: "Supabase staging is already empty (0 pending PYQs or Mocks).",
      });
    }

    // 2. Merge staged PYQs into SYNCED_ADMIN_PYQ_DATASETS
    const datasetMap = new Map<string, PyqDatasetEntry>();
    for (const ds of SYNCED_ADMIN_PYQ_DATASETS) {
      const key = `${ds.examName.trim().toLowerCase()}::${ds.year.trim()}::${ds.paper.trim().toLowerCase()}`;
      datasetMap.set(key, {
        examName: ds.examName,
        year: ds.year,
        paper: ds.paper,
        questions: [...ds.questions],
      });
    }

    for (const row of pyqRows) {
      const m = row.metadata || {};
      const examName = String(m.examName || "OPSC ASO").trim();
      const year = String(m.year || "2022").trim();
      const paper = String(m.paper || "Paper 1").trim();
      const key = `${examName.toLowerCase()}::${year}::${paper.toLowerCase()}`;

      const ds = datasetMap.get(key) || { examName, year, paper, questions: [] };
      const qObj: any = {
        id: String(row.id),
        question: String(m.question || row.title || ""),
        ...(m.question_or ? { question_or: String(m.question_or) } : {}),
        options: Array.isArray(m.options) ? m.options : [],
        ...(Array.isArray(m.options_or) ? { options_or: m.options_or } : {}),
        correctAnswer: Number(m.answerIndex ?? m.correctAnswer ?? 0),
        subject: String(m.subject || "General Awareness"),
        topic: String(m.topic || "General"),
        explanation: String(m.explanation || ""),
        ...(Array.isArray(m.optionExplanations) ? { optionExplanations: m.optionExplanations } : {}),
      };

      const existingIdx = ds.questions.findIndex((q) => String(q.id) === String(row.id));
      if (existingIdx >= 0) {
        ds.questions[existingIdx] = qObj;
      } else {
        ds.questions.push(qObj);
      }
      datasetMap.set(key, ds);
    }

    const updatedPyqDatasets = Array.from(datasetMap.values());

    // 3. Merge staged Mocks into SYNCED_ADMIN_MOCK_PAPERS
    const mockMap = new Map<string, MockPaperItem>();
    for (const m of SYNCED_ADMIN_MOCK_PAPERS) {
      mockMap.set(String(m.id), m);
    }
    for (const row of mockRows) {
      const meta = row.metadata || {};
      const paperObj: MockPaperItem = {
        id: String(row.id),
        exam: String(meta.exam || "Odisha Police SI"),
        code: String(meta.code || "MOCK"),
        year: String(meta.year || "2026"),
        sessionLabel: String(meta.sessionLabel || "Full Mock Test"),
        tab: (["full", "subject", "chapter", "topic"].includes(meta.tab) ? meta.tab : "full") as MockPaperItem["tab"],
        title: String(meta.title || row.title || "Mock Test"),
        subtitle: String(meta.subtitle || row.description || "CBT Mock Practice Set"),
        subject: String(meta.subject || "General Studies"),
        chapter: String(meta.chapter || "Mixed Practice"),
        topic: String(meta.topic || "Full Syllabus"),
        questionsCount: Number(meta.questionsCount || (Array.isArray(meta.questions) ? meta.questions.length : 0)),
        durationMinutes: Number(meta.durationMinutes || 60),
        positiveMarks: Number(meta.positiveMarks ?? 1),
        negativeMarks: Number(meta.negativeMarks ?? 0.25),
        cutOffScore: Number(meta.cutOffScore ?? 60),
        isBilingual: Boolean(meta.isBilingual),
        questions: Array.isArray(meta.questions) ? meta.questions : [],
      };
      mockMap.set(paperObj.id, paperObj);
    }
    const updatedMockPapers = Array.from(mockMap.values());

    // 4. Build updated TypeScript file contents
    const pyqTsContent = `import { PyqDatasetEntry } from "./pyqMasterRegistry";

// Auto-synced from Admin Studio at ${new Date().toISOString()}
export const SYNCED_ADMIN_PYQ_DATASETS: PyqDatasetEntry[] = ${JSON.stringify(updatedPyqDatasets, null, 2)};
`;

    const mockTsContent = `import { MockPaperItem } from "./mockCatalog";

// Auto-synced from Admin Studio at ${new Date().toISOString()}
export const SYNCED_ADMIN_MOCK_PAPERS: MockPaperItem[] = ${JSON.stringify(updatedMockPapers, null, 2)};
`;

    // 5. Commit to isolated content-sync branch, then auto-merge into main
    const targetBranch = await ensureContentSyncBranch(githubToken);
    const refData = await githubRequest(`/git/ref/heads/${targetBranch}`, githubToken);
    const latestCommitSha = refData.object.sha;
    const commitData = await githubRequest(`/git/commits/${latestCommitSha}`, githubToken);
    const baseTreeSha = commitData.tree.sha;

    const treeEntries: Array<{ path: string; mode: string; type: string; content: string }> = [];
    if (pyqRows.length > 0) {
      treeEntries.push({
        path: "frontend/src/data/syncedAdminPyqBank.ts",
        mode: "100644",
        type: "blob",
        content: pyqTsContent,
      });
    }
    if (mockRows.length > 0) {
      treeEntries.push({
        path: "frontend/src/data/syncedAdminMockBank.ts",
        mode: "100644",
        type: "blob",
        content: mockTsContent,
      });
    }

    const newTree = await githubRequest("/git/trees", githubToken, {
      method: "POST",
      body: JSON.stringify({
        base_tree: baseTreeSha,
        tree: treeEntries,
      }),
    });

    const commitMsg = `chore(admin-sync): sync ${pyqRows.length} PYQs & ${mockRows.length} Mocks to static TS bank`;
    const createdCommit = await githubRequest("/git/commits", githubToken, {
      method: "POST",
      body: JSON.stringify({
        message: commitMsg,
        tree: newTree.sha,
        parents: [latestCommitSha],
      }),
    });

    await githubRequest(`/git/refs/heads/${targetBranch}`, githubToken, {
      method: "PATCH",
      body: JSON.stringify({ sha: createdCommit.sha, force: false }),
    });

    if (targetBranch === GITHUB_SYNC_BRANCH) {
      await mergeContentSyncToMain(githubToken);
    }

    // 6. Flush staged pyq & mock rows from Supabase
    if (pyqRows.length > 0) {
      const pyqIds = pyqRows.map((r) => r.id);
      for (let i = 0; i < pyqIds.length; i += 200) {
        const chunk = pyqIds.slice(i, i + 200);
        const { error: delErr } = await supabase
          .from("content")
          .delete()
          .in("id", chunk)
          .eq("content_type", "pyq");
        if (delErr) throw new Error(`GitHub committed, but Supabase PYQ cleanup failed: ${delErr.message}`);
      }
    }

    if (mockRows.length > 0) {
      const mockIds = mockRows.map((r) => r.id);
      const { error: delMockErr } = await supabase
        .from("content")
        .delete()
        .in("id", mockIds)
        .eq("content_type", "mock");
      if (delMockErr) throw new Error(`GitHub committed, but Supabase Mock cleanup failed: ${delMockErr.message}`);
    }

    return NextResponse.json({
      success: true,
      syncedPyqs: pyqRows.length,
      syncedMocks: mockRows.length,
      commitSha: createdCommit.sha,
      message: `Synced ${pyqRows.length} PYQs & ${mockRows.length} Mocks to GitHub and cleared Supabase staging!`,
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Sync to GitHub failed.",
      },
      { status: 500 }
    );
  }
}