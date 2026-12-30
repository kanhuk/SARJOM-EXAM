import { invalidatePyqBankCache } from "@/lib/notes-pyq-sync";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isValidAdminSession } from "@/lib/admin-session";
import { MOCK_CATALOG } from "@/data/mockCatalog";
import { ALL_CATALOG_PYQ_QUESTIONS } from "@/data/pyqMasterRegistry";
import { buildAutoOptionExplanations } from "@/lib/rawQuestionParser";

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

  const { searchParams } = new URL(request.url);
  const questionId = (searchParams.get("questionId") || "").trim();
  if (!questionId) {
    return NextResponse.json({ success: false, error: "questionId is required." }, { status: 400 });
  }

  const { url, key, headers } = getSupabaseRest();

  // 1. Search in Supabase PYQs and Mocks first
  if (url && key) {
    try {
      const pyqRes = await fetch(
        `${url}/rest/v1/content?content_type=eq.pyq&id=eq.${encodeURIComponent(questionId)}&select=*`,
        { headers, cache: "no-store" }
      );
      if (pyqRes.ok) {
        const rows = await pyqRes.json();
        if (Array.isArray(rows) && rows[0]) {
          const m = rows[0].metadata || {};
          return NextResponse.json({
            success: true,
            sourceType: "pyq",
            parentId: rows[0].id,
            question: {
              id: rows[0].id,
              question: m.question || rows[0].title || "",
              options: Array.isArray(m.options) ? m.options : ["", "", "", ""],
              correctIndex: Number(m.answerIndex ?? m.correctAnswer ?? 0),
              explanation: m.explanation || "",
              examName: m.examName || "PYQ",
              subject: m.subject || "General",
            },
          });
        }
      }

      const mockRes = await fetch(
        `${url}/rest/v1/content?content_type=eq.mock&select=*&limit=200`,
        { headers, cache: "no-store" }
      );
      if (mockRes.ok) {
        const mocks = await mockRes.json();
        if (Array.isArray(mocks)) {
          for (const mockRow of mocks) {
            const qs = Array.isArray(mockRow.metadata?.questions) ? mockRow.metadata.questions : [];
            const found = qs.find((q: Record<string, unknown>) => String(q.id) === questionId);
            if (found) {
              return NextResponse.json({
                success: true,
                sourceType: "mock",
                parentId: mockRow.id,
                parentTitle: mockRow.title,
                question: {
                  id: String(found.id),
                  question: String(found.question || ""),
                  options: Array.isArray(found.options) ? found.options : ["", "", "", ""],
                  correctIndex: Number(found.correctIndex ?? found.answerIndex ?? 0),
                  explanation: String(found.explanation || ""),
                  examName: String(mockRow.metadata?.exam || "Mock Test"),
                  subject: String(found.subject || "General"),
                },
              });
            }
          }
        }
      }
    } catch {
      // Fallback to static catalogs
    }
  }

  // 2. Search in static MOCK_CATALOG
  for (const paper of MOCK_CATALOG) {
    const found = paper.questions.find((q) => q.id === questionId);
    if (found) {
      return NextResponse.json({
        success: true,
        sourceType: "mock",
        parentId: paper.id,
        parentTitle: paper.title,
        question: {
          id: found.id,
          question: found.question,
          options: [...found.options],
          correctIndex: Number(found.correctIndex ?? 0),
          explanation: found.explanation || "",
          examName: paper.exam,
          subject: found.subject || "General",
        },
      });
    }
  }

  // 3. Search in static Odisha Police SI 2023 PYQs
  const allStaticPyqs = [
    ...ALL_CATALOG_PYQ_QUESTIONS,
  ];
  const staticPyq = allStaticPyqs.find((q) => q.id === questionId);
  if (staticPyq) {
    return NextResponse.json({
      success: true,
      sourceType: "pyq",
      parentId: staticPyq.id,
      question: {
        id: staticPyq.id,
        question: staticPyq.question,
        options: [...staticPyq.options],
        correctIndex: Number((staticPyq as unknown as Record<string, unknown>).answerIndex ?? staticPyq.correctAnswer ?? 0),
        explanation: staticPyq.explanation || "",
        examName: staticPyq.examName || "General",
        subject: staticPyq.subject || "General",
      },
    });
  }

  return NextResponse.json({
    success: true,
    sourceType: "custom",
    parentId: questionId,
    question: null,
  });
}

export async function POST(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }

  const { url, key, headers } = getSupabaseRest();
  if (!url || !key) {
    return NextResponse.json({ success: false, error: "Database unavailable." }, { status: 500 });
  }

  try {
    const body = await request.json();
    const reportId = String(body?.reportId || "").trim();
    const sourceType = String(body?.sourceType || "mock").trim();
    const parentId = String(body?.parentId || "").trim();
    const questionId = String(body?.questionId || "").trim();
    const question = String(body?.question || "").trim();
    const options = Array.isArray(body?.options) ? body.options.map((o: unknown) => String(o ?? "").trim()) : [];
    const correctIndex = Number(body?.correctIndex ?? 0);
    const explanation = String(body?.explanation || "").trim();
    const examName = String(body?.examName || "Odisha Police SI").trim();
    const subject = String(body?.subject || "General").trim();

    if (!question || options.length < 4 || options.some((o: string) => !o)) {
      return NextResponse.json({ success: false, error: "Question and all 4 options are required." }, { status: 400 });
    }
    if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
      return NextResponse.json({ success: false, error: "Select a valid correct option (A, B, C, or D)." }, { status: 400 });
    }

    const optionExplanations = buildAutoOptionExplanations(options, correctIndex, explanation);
    const now = new Date().toISOString();

    if (sourceType === "mock" && parentId) {
      // Load existing mock from Supabase or MOCK_CATALOG
      let mockMeta: Record<string, unknown> | null = null;
      let mockTitle = "";
      let mockDescription = "";

      const getMockRes = await fetch(
        `${url}/rest/v1/content?content_type=eq.mock&id=eq.${encodeURIComponent(parentId)}&select=*`,
        { headers, cache: "no-store" }
      );
      if (getMockRes.ok) {
        const rows = await getMockRes.json();
        if (Array.isArray(rows) && rows[0]) {
          mockMeta = { ...(rows[0].metadata || {}) };
          mockTitle = rows[0].title || "";
          mockDescription = rows[0].description || "";
        }
      }

      if (!mockMeta) {
        const staticMock = MOCK_CATALOG.find((m) => m.id === parentId);
        if (staticMock) {
          mockMeta = JSON.parse(JSON.stringify(staticMock));
          mockTitle = staticMock.title;
          mockDescription = staticMock.subtitle;
        }
      }

      if (mockMeta && Array.isArray(mockMeta.questions)) {
        mockMeta.questions = (mockMeta.questions as Array<Record<string, unknown>>).map((qItem) => {
          if (String(qItem.id) !== questionId) return qItem;
          return {
            ...qItem,
            question,
            options,
            correctIndex,
            explanation,
            optionExplanations,
          };
        });

        const upsertRes = await fetch(`${url}/rest/v1/content?on_conflict=id`, {
          method: "POST",
          headers: { ...headers, Prefer: "resolution=merge-duplicates,return=representation" },
          body: JSON.stringify({
            id: parentId,
            content_type: "mock",
            title: mockTitle || String(mockMeta.title || "Mock Test"),
            description: mockDescription || String(mockMeta.subtitle || "Updated Mock Test"),
            status: "published",
            created_at: now,
            metadata: mockMeta,
          }),
        });
        if (!upsertRes.ok) {
          const errTxt = await upsertRes.text();
          return NextResponse.json({ success: false, error: `Mock update failed: ${errTxt}` }, { status: 500 });
        }
      }
    } else if (questionId) {
      // Upsert PYQ question into content table
      const upsertPyq = await fetch(`${url}/rest/v1/content?on_conflict=id`, {
        method: "POST",
        headers: { ...headers, Prefer: "resolution=merge-duplicates,return=representation" },
        body: JSON.stringify({
          id: questionId,
          content_type: "pyq",
          title: question,
          description: explanation || `${examName} - ${subject}`,
          status: "published",
          created_at: now,
          metadata: {
            question,
            options,
            answerIndex: correctIndex,
            examName,
            subject,
            explanation,
            optionExplanations,
            verified: true,
          },
        }),
      });
      if (!upsertPyq.ok) {
        const errTxt = await upsertPyq.text();
        return NextResponse.json({ success: false, error: `PYQ update failed: ${errTxt}` }, { status: 500 });
      }
    }

    // Mark the student report as resolved with full audit trail
    if (reportId) {
      const repGet = await fetch(`${url}/rest/v1/content?id=eq.${encodeURIComponent(reportId)}&select=*`, {
        headers,
        cache: "no-store",
      });
      const repRows = repGet.ok ? await repGet.json() : [];
      const existingRep = Array.isArray(repRows) ? repRows[0] : null;
      const correctLetter = String.fromCharCode(65 + correctIndex);
      const nextMeta = {
        ...(existingRep?.metadata || {}),
        reportStatus: "resolved",
        resolvedAt: now,
        appliedFixSummary: `Updated Question & Answer Key to Option ${correctLetter} (${options[correctIndex]})`,
      };

      await fetch(`${url}/rest/v1/content?id=eq.${encodeURIComponent(reportId)}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ status: "resolved", metadata: nextMeta }),
      });
    }

    const correctLetter = ["A", "B", "C", "D"][Math.max(0, Math.min(3, Number(body?.correctIndex ?? 0)))] || "A";
    const propagate = body?.propagate !== false;
    const relatedReportIds: string[] = Array.isArray(body?.relatedReportIds)
      ? Array.from(new Set(body.relatedReportIds.map((x: unknown) => String(x || "").trim()).filter(Boolean)))
      : [];
    let propagatedMocks = 0;
    let resolvedReportsCount = reportId ? 1 : 0;

    if (propagate) {
      const normTarget = String(question || "").toLowerCase().replace(/\s+/g, " ").trim();
      const mocksRes = await fetch(
        `${url}/rest/v1/content?content_type=eq.mock&select=id,title,description,metadata&limit=200`,
        { headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: "no-store" }
      );
      if (mocksRes.ok) {
        const mockRows = (await mocksRes.json()) as Array<{
          id: string;
          title?: string;
          description?: string;
          metadata?: Record<string, unknown>;
        }>;
        for (const mr of mockRows) {
          if (sourceType === "mock" && String(mr.id) === parentId) continue;
          const mm = (mr.metadata && typeof mr.metadata === "object" ? mr.metadata : {}) as Record<string, unknown>;
          const qs = Array.isArray(mm.questions) ? [...mm.questions] : [];
          let changed = false;
          const nextQs = qs.map((item) => {
            if (!item || typeof item !== "object") return item;
            const qObj = item as Record<string, unknown>;
            const idMatch = questionId && String(qObj.id || "") === questionId;
            const textMatch =
              normTarget.length >= 20 &&
              String(qObj.question || "").toLowerCase().replace(/\s+/g, " ").trim() === normTarget;
            if (!idMatch && !textMatch) return item;
            changed = true;
            return {
              ...qObj,
              question,
              options,
              correctIndex,
              answerIndex: correctIndex,
              explanation,
            };
          });
          if (changed) {
            const upMock = await fetch(`${url}/rest/v1/content?on_conflict=id`, {
              method: "POST",
              headers: {
                apikey: key,
                Authorization: `Bearer ${key}`,
                "Content-Type": "application/json",
                Prefer: "resolution=merge-duplicates,return=minimal",
              },
              body: JSON.stringify({
                id: mr.id,
                content_type: "mock",
                title: mr.title || String(mm.title || "Mock Test"),
                description: mr.description || String(mm.subtitle || "Updated Mock Test"),
                status: "published",
                metadata: { ...mm, questions: nextQs },
              }),
            });
            if (upMock.ok) propagatedMocks++;
          }
        }
      }

      const extraToResolve = relatedReportIds.filter((rid) => rid && rid !== reportId);
      for (const rid of extraToResolve) {
        const rRes = await fetch(`${url}/rest/v1/content?id=eq.${encodeURIComponent(rid)}&select=id,metadata`, {
          headers: { apikey: key, Authorization: `Bearer ${key}` },
          cache: "no-store",
        });
        const rRows = rRes.ok ? await rRes.json() : [];
        const rMeta = (Array.isArray(rRows) && rRows[0]?.metadata) || {};
        const pRes = await fetch(`${url}/rest/v1/content?id=eq.${encodeURIComponent(rid)}`, {
          method: "PATCH",
          headers: {
            apikey: key,
            Authorization: `Bearer ${key}`,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            status: "resolved",
            metadata: {
              ...rMeta,
              reportStatus: "resolved",
              resolvedAt: new Date().toISOString(),
              appliedFixSummary: `Cross-propagated fix to Option ${correctLetter}`,
            },
          }),
        });
        if (pRes.ok) resolvedReportsCount++;
      }
    }

    invalidatePyqBankCache();
    revalidatePath("/");
    revalidatePath("/pyq");
    revalidatePath("/mock-test");

    return NextResponse.json({ success: true, propagatedMocks, resolvedReportsCount }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to apply question fix." },
      { status: 500 }
    );
  }
}
