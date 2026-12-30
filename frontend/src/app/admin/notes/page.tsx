"use client";

import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from "react";
import { PDFDocument } from "pdf-lib";
import type { MergePlan, NoteDocLike, NoteSectionItem } from "@/lib/notes-dedup";
import { NotePyqSyncDrawer } from "@/components/admin/NotePyqSyncDrawer";
import { PYQ_SUBJECTS, getTopicsForSubject, getSubtopicsForTopic } from "@/lib/pyqTaxonomy";

type AdminNoteRow = {
  id: string;
  title: string;
  status: string;
  updatedAt?: string;
  metadata?: Partial<NoteDocLike> & {
    examTags?: string[];
    language?: string;
    sources?: string[];
  };
};

type BatchFile = {
  mimeType: string;
  data: string;
};

type BatchJob = {
  id: string;
  label: string;
  mode: "sarjom-ai" | "photo" | "pdf-2page";
  status: "queued" | "running" | "done" | "failed";
  error?: string;
  promptOrText?: string;
  files?: BatchFile[];
  sections: NoteSectionItem[];
};

type StudioTab = "all-notes" | "sarjom-ai" | "photo" | "pdf-2page" | "pyq-sync";

type ExtractedEntry = {
  jobId: string;
  jobLabel: string;
  idx: number;
  section: NoteSectionItem;
};

type TopicCardGroup = {
  key: string;
  defaultChapter: string;
  defaultTopic: string;
  defaultSubTopic: string;
  entries: ExtractedEntry[];
};

type GroupOverride = {
  chapter?: string;
  topic?: string;
  subTopic?: string;
};

const SUBJECTS = Array.from(
  new Set([
    ...PYQ_SUBJECTS,
    "Odisha GK",
    "Reasoning",
    "Mathematics",
    "English",
    "Odia Language",
    "Computer Awareness",
    "CSAT",
    "Custom Subject",
  ])
);

function readFileAsBase64(file: File): Promise<BatchFile> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const idx = result.indexOf(",");
      resolve({
        mimeType: file.type || "image/png",
        data: idx >= 0 ? result.slice(idx + 1) : result,
      });
    };
    reader.onerror = () => reject(new Error(`Could not read ${file.name}`));
    reader.readAsDataURL(file);
  });
}

function uint8ToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    binary += String.fromCharCode.apply(null, Array.from(chunk));
  }
  return btoa(binary);
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function AdminNotesStudioPage() {
  const [activeTab, setActiveTab] = useState<StudioTab>("sarjom-ai");
  const [subject, setSubject] = useState<string>(PYQ_SUBJECTS[0] || "Polity & Governance");
  const [customSubjectInput, setCustomSubjectInput] = useState("");
  const [chapter, setChapter] = useState("");
  const [topic, setTopic] = useState("");
  const [subTopic, setSubTopic] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("ALL");

  const [dbNotes, setDbNotes] = useState<AdminNoteRow[]>([]);
  const [loadingDb, setLoadingDb] = useState(true);
  const [jobs, setJobs] = useState<BatchJob[]>([]);
  const [slicingPdf, setSlicingPdf] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [checkingDup, setCheckingDup] = useState(false);
  const [savingKey, setSavingKey] = useState<string | null>(null);

  const [groupOverrides, setGroupOverrides] = useState<Record<string, GroupOverride>>({});
  const [groupMergePlans, setGroupMergePlans] = useState<Record<string, MergePlan>>({});
  const [conflictChoice, setConflictChoice] = useState<Record<string, "skip" | "append">>({});
  const [savedGroupStatus, setSavedGroupStatus] = useState<Record<string, "draft" | "published">>({});
  const [savedGroupIds, setSavedGroupIds] = useState<Record<string, string>>({});
  const [banner, setBanner] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const effectiveSubject =
    subject === "Custom Subject" ? customSubjectInput.trim() || "General Studies" : subject;

  const loadExistingNotes = useCallback(async () => {
    setLoadingDb(true);
    try {
      const res = await fetch("/api/admin/notes", { credentials: "include", cache: "no-store" });
      const data = (await res.json()) as { success?: boolean; notes?: AdminNoteRow[] };
      if (data.success && Array.isArray(data.notes)) {
        setDbNotes(data.notes);
      }
    } catch {
      // Keep current list on transient failure
    } finally {
      setLoadingDb(false);
    }
  }, []);

  useEffect(() => {
    void loadExistingNotes();
  }, [loadExistingNotes]);

  const publishedDocs = useMemo<NoteDocLike[]>(() => {
    return dbNotes.map((row) => {
      const m = row.metadata || {};
      return {
        slug: String(m.slug || slugify(row.title)),
        subject: String(m.subject || "General Studies"),
        chapter: String(m.chapter || "General"),
        topic: String(m.topic || row.title),
        subTopic: String(m.subTopic || ""),
        summary: String(m.summary || ""),
        sections: Array.isArray(m.sections) ? (m.sections as NoteSectionItem[]) : [],
      };
    });
  }, [dbNotes]);

  const availableSubjectsInDb = useMemo(() => {
    const set = new Set<string>();
    for (const n of dbNotes) {
      const s = String(n.metadata?.subject || "").trim();
      if (s) set.add(s);
    }
    return Array.from(set).sort();
  }, [dbNotes]);

  const filteredDbNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dbNotes.filter((n) => {
      const rowSub = String(n.metadata?.subject || "").trim();
      if (subjectFilter !== "ALL" && rowSub !== subjectFilter) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        rowSub.toLowerCase().includes(q) ||
        String(n.metadata?.chapter || "").toLowerCase().includes(q) ||
        String(n.metadata?.topic || "").toLowerCase().includes(q)
      );
    });
  }, [dbNotes, searchQuery, subjectFilter]);

  const allExtractedSections = useMemo<ExtractedEntry[]>(
    () =>
      jobs.flatMap((job) =>
        job.sections.map((section, idx) => ({
          jobId: job.id,
          jobLabel: job.label,
          idx,
          section,
        }))
      ),
    [jobs]
  );

  // Automatically group extracted sections into separate cards by Chapter + Topic
  const groupedNotes = useMemo<TopicCardGroup[]>(() => {
    if (allExtractedSections.length === 0) return [];

    if (editingNoteId) {
      const fallbackTopic = topic.trim() || allExtractedSections[0]?.section.topic || effectiveSubject;
      const fallbackChapter = chapter.trim() || allExtractedSections[0]?.section.chapter || "General";
      const subSet = new Set(
        allExtractedSections.map((e) => (e.section.subTopic || "").trim()).filter(Boolean)
      );
      return [
        {
          key: `edit-${editingNoteId}`,
          defaultChapter: fallbackChapter,
          defaultTopic: fallbackTopic,
          defaultSubTopic: subTopic.trim() || Array.from(subSet).slice(0, 3).join(", "),
          entries: allExtractedSections,
        },
      ];
    }

    const map = new Map<string, TopicCardGroup>();

    for (const entry of allExtractedSections) {
      const sec = entry.section;
      const detectedChapter = (sec.chapter || "").trim() || chapter.trim() || "General";
      const detectedTopic =
        (sec.topic || "").trim() ||
        topic.trim() ||
        (sec.subTopic || "").trim() ||
        (sec.heading || "").trim() ||
        effectiveSubject;

      const key = slugify(`${detectedChapter}--${detectedTopic}`) || "general-topic";
      const existingGroup = map.get(key);

      if (existingGroup) {
        existingGroup.entries.push(entry);
      } else {
        map.set(key, {
          key,
          defaultChapter: detectedChapter,
          defaultTopic: detectedTopic,
          defaultSubTopic: "",
          entries: [entry],
        });
      }
    }

    return Array.from(map.values()).map((grp) => {
      const subTopics = Array.from(
        new Set(grp.entries.map((e) => (e.section.subTopic || "").trim()).filter(Boolean))
      );
      return {
        ...grp,
        defaultSubTopic: subTopic.trim() || subTopics.slice(0, 3).join(", "),
      };
    });
  }, [allExtractedSections, chapter, topic, subTopic, effectiveSubject, editingNoteId]);

  const progressStats = useMemo(() => {
    const total = jobs.length;
    const done = jobs.filter((j) => j.status === "done").length;
    const failed = jobs.filter((j) => j.status === "failed").length;
    const pending = jobs.filter((j) => j.status === "queued" || j.status === "running").length;
    return { total, done, failed, pending };
  }, [jobs]);

  const clearExtractionState = () => {
    setGroupOverrides({});
    setGroupMergePlans({});
    setConflictChoice({});
    setSavedGroupStatus({});
    setSavedGroupIds({});
  };

  const resetWorkspace = () => {
    setEditingNoteId(null);
    setChapter("");
    setTopic("");
    setSubTopic("");
    setAiPrompt("");
    setJobs([]);
    clearExtractionState();
    setBanner(null);
  };

  const getGroupFields = (group: TopicCardGroup) => {
    const ov = groupOverrides[group.key] || {};
    return {
      chapter: ov.chapter !== undefined ? ov.chapter : group.defaultChapter,
      topic: ov.topic !== undefined ? ov.topic : group.defaultTopic,
      subTopic: ov.subTopic !== undefined ? ov.subTopic : group.defaultSubTopic,
    };
  };

  const updateGroupField = (
    groupKey: string,
    field: keyof GroupOverride,
    value: string
  ) => {
    setGroupOverrides((prev) => ({
      ...prev,
      [groupKey]: {
        ...(prev[groupKey] || {}),
        [field]: value,
      },
    }));
  };

  const handleLoadNoteForEdit = (row: AdminNoteRow) => {
    const m = row.metadata || {};
    const loadedSubject = String(m.subject || "General Studies").trim();
    if (SUBJECTS.includes(loadedSubject) && loadedSubject !== "Custom Subject") {
      setSubject(loadedSubject);
      setCustomSubjectInput("");
    } else {
      setSubject("Custom Subject");
      setCustomSubjectInput(loadedSubject);
    }
    setChapter(String(m.chapter || ""));
    setTopic(String(m.topic || row.title));
    setSubTopic(String(m.subTopic || ""));
    setAiPrompt(String(m.summary || ""));
    setEditingNoteId(row.id);
    clearExtractionState();

    const existingSections = Array.isArray(m.sections) ? (m.sections as NoteSectionItem[]) : [];
    setJobs(
      existingSections.length > 0
        ? [
            {
              id: `existing-${row.id}`,
              label: "Loaded Existing Sections",
              mode: "sarjom-ai",
              status: "done",
              sections: existingSections,
            },
          ]
        : []
    );
    setActiveTab("sarjom-ai");
    setBanner({ type: "ok", text: `Loaded "${row.title}" for editing.` });
  };

  const handlePdfUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSlicingPdf(true);
    setBanner(null);
    setGroupMergePlans({});

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const pageCount = pdfDoc.getPageCount();
      const newJobs: BatchJob[] = [];

      for (let i = 0; i < pageCount; i += 2) {
        const subPdf = await PDFDocument.create();
        const indices = i + 1 < pageCount ? [i, i + 1] : [i];
        const copiedPages = await subPdf.copyPages(pdfDoc, indices);
        copiedPages.forEach((p) => subPdf.addPage(p));
        const pdfBytes = await subPdf.save();
        const base64 = uint8ToBase64(new Uint8Array(pdfBytes));

        const startPage = i + 1;
        const endPage = Math.min(i + 2, pageCount);

        newJobs.push({
          id: `pdf-${Date.now()}-${i}`,
          label: `${file.name} (Pages ${startPage}-${endPage})`,
          mode: "pdf-2page",
          status: "queued",
          files: [{ mimeType: "application/pdf", data: base64 }],
          sections: [],
        });
      }

      setJobs((prev) => [...prev, ...newJobs]);
      setBanner({
        type: "ok",
        text: `Split ${pageCount}-page PDF into ${newJobs.length} 2-page batch jobs. Click "Process Queue" — chapters & topics will auto-detect.`,
      });
    } catch (err) {
      setBanner({ type: "err", text: err instanceof Error ? err.message : "Failed to slice PDF." });
    } finally {
      setSlicingPdf(false);
      e.target.value = "";
    }
  };

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setBanner(null);
    setGroupMergePlans({});

    try {
      const loadedFiles = await Promise.all(files.map((f) => readFileAsBase64(f)));
      const newJobs: BatchJob[] = loadedFiles.map((lf, idx) => ({
        id: `photo-${Date.now()}-${idx}`,
        label: files[idx]?.name || `Photo ${idx + 1}`,
        mode: "photo",
        status: "queued",
        files: [lf],
        sections: [],
      }));

      setJobs((prev) => [...prev, ...newJobs]);
      setBanner({
        type: "ok",
        text: `Queued ${newJobs.length} photo OCR job(s). Click "Process Queue" to extract & auto-group notes.`,
      });
    } catch (err) {
      setBanner({ type: "err", text: err instanceof Error ? err.message : "Failed to load photos." });
    } finally {
      e.target.value = "";
    }
  };

  const executeJob = async (job: BatchJob): Promise<boolean> => {
    setJobs((prev) =>
      prev.map((j) => (j.id === job.id ? { ...j, status: "running", error: undefined } : j))
    );

    try {
      const res = await fetch("/api/admin/notes/ingest-batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          mode: job.mode,
          batchLabel: job.label,
          subject: effectiveSubject,
          chapter: chapter.trim(),
          topic: topic.trim(),
          subTopic: subTopic.trim(),
          promptOrText: job.promptOrText,
          files: job.files,
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        error?: string;
        sections?: NoteSectionItem[];
      };

      if (!res.ok || !data.success) {
        throw new Error(data.error || `Batch request failed (${res.status})`);
      }

      const sections = Array.isArray(data.sections) ? data.sections : [];
      setJobs((prev) =>
        prev.map((j) => (j.id === job.id ? { ...j, status: "done", sections } : j))
      );
      return true;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Execution failed";
      setJobs((prev) =>
        prev.map((j) => (j.id === job.id ? { ...j, status: "failed", error: errorMsg } : j))
      );
      return false;
    }
  };

  const handleAddSarjomAiJob = async (runImmediately: boolean) => {
    if (!aiPrompt.trim()) {
      setBanner({ type: "err", text: "Please paste syllabus text, topic notes, or instructions first." });
      return;
    }
    const newJob: BatchJob = {
      id: `ai-${Date.now()}`,
      label: topic.trim() || `${effectiveSubject} AI Notes`,
      mode: "sarjom-ai",
      status: "queued",
      promptOrText: aiPrompt.trim(),
      sections: [],
    };
    setJobs((prev) => [...prev, newJob]);
    setGroupMergePlans({});
    setBanner({ type: "ok", text: "Sarjom AI job added to queue." });

    if (runImmediately) {
      setProcessing(true);
      try {
        const ok = await executeJob(newJob);
        if (ok) {
          setBanner({
            type: "ok",
            text: "Sarjom AI generated and auto-grouped structured sections.",
          });
        }
      } finally {
        setProcessing(false);
      }
    }
  };

  const runAllQueuedJobs = async () => {
    const runnable = jobs.filter((j) => j.status === "queued" || j.status === "failed");
    if (runnable.length === 0) {
      setBanner({ type: "err", text: "No queued or failed jobs to process." });
      return;
    }
    setProcessing(true);
    setBanner(null);
    setGroupMergePlans({});
    let succeeded = 0;
    try {
      for (const job of runnable) {
        const ok = await executeJob(job);
        if (ok) succeeded++;
      }
      setBanner({
        type: succeeded === runnable.length ? "ok" : "err",
        text: `Processed ${succeeded}/${runnable.length} batch job(s). Topics and chapters are grouped into separate cards below.`,
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleRetrySingleJob = async (job: BatchJob) => {
    setProcessing(true);
    setGroupMergePlans({});
    try {
      const ok = await executeJob(job);
      setBanner({
        type: ok ? "ok" : "err",
        text: ok ? `Retried "${job.label}" successfully.` : `Retry failed for "${job.label}".`,
      });
    } finally {
      setProcessing(false);
    }
  };

  const handleRemoveSection = (jobId: string, secIdx: number) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, sections: j.sections.filter((_, i) => i !== secIdx) } : j
      )
    );
    setGroupMergePlans({});
  };

  const handleCheckAllDuplicates = async () => {
    if (groupedNotes.length === 0) {
      setBanner({ type: "err", text: "Process at least one job before checking duplicates." });
      return;
    }
    setCheckingDup(true);
    setBanner(null);
    const nextPlans: Record<string, MergePlan> = {};
    let totalAdded = 0;
    let totalSkipped = 0;
    let totalConflicts = 0;

    try {
      for (const group of groupedNotes) {
        const fields = getGroupFields(group);
        const finalChapter = fields.chapter.trim() || "General";
        const finalTopic = fields.topic.trim() || effectiveSubject;
        const incomingNote: NoteDocLike = {
          slug: slugify(`${effectiveSubject}-${finalChapter}-${finalTopic}`),
          subject: effectiveSubject,
          chapter: finalChapter,
          topic: finalTopic,
          subTopic: fields.subTopic.trim(),
          summary: aiPrompt.trim(),
          sections: group.entries.map((e) => e.section),
        };

        const res = await fetch("/api/admin/notes/check-duplicates", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            publishedNotes: publishedDocs,
            incoming: incomingNote,
          }),
        });

        const data = (await res.json()) as { success?: boolean; plan?: MergePlan; error?: string };
        if (!res.ok || !data.success || !data.plan) {
          throw new Error(data.error || `Duplicate check failed for ${finalTopic}`);
        }

        nextPlans[group.key] = data.plan;
        totalAdded += data.plan.summary.added;
        totalSkipped += data.plan.summary.skipped;
        totalConflicts += data.plan.summary.conflicts;
      }

      setGroupMergePlans(nextPlans);
      setConflictChoice({});
      setBanner({
        type: "ok",
        text: `Checked ${groupedNotes.length} topic card(s): +${totalAdded} new, ${totalSkipped} skipped, ${totalConflicts} conflict(s).`,
      });
    } catch (err) {
      setBanner({
        type: "err",
        text: err instanceof Error ? err.message : "Duplicate check failed.",
      });
    } finally {
      setCheckingDup(false);
    }
  };

  const saveSingleGroupCore = async (
    group: TopicCardGroup,
    status: "draft" | "published"
  ): Promise<{ ok: boolean; topic: string; count: number; error?: string; info?: string }> => {
    const fields = getGroupFields(group);
    const finalChapter = fields.chapter.trim() || "General";
    const finalTopic = fields.topic.trim() || effectiveSubject;
    const finalSubTopic = fields.subTopic.trim();
    const rawSections = group.entries.map((e) => e.section);

    if (rawSections.length === 0) {
      return { ok: false, topic: finalTopic, count: 0, error: "No sections in this card." };
    }

    let finalSections: NoteSectionItem[] = rawSections;
    let targetNoteId: string | undefined =
      editingNoteId || savedGroupIds[group.key] || undefined;

    const plan = groupMergePlans[group.key];
    if (plan && !editingNoteId && !savedGroupIds[group.key]) {
      const approvedIncoming: NoteSectionItem[] = [];
      plan.decisions.forEach((decision, idx) => {
        if (decision.action === "APPEND_NEW") {
          approvedIncoming.push(decision.section);
        } else if (
          decision.action === "REVIEW_CONFLICT" &&
          conflictChoice[`${group.key}:${idx}`] === "append"
        ) {
          approvedIncoming.push(decision.incoming);
        }
      });

      const matchedExisting = dbNotes.find(
        (n) => String(n.metadata?.slug || slugify(n.title)) === plan.targetSlug
      );

      if (matchedExisting) {
        if (approvedIncoming.length === 0) {
          return {
            ok: false,
            topic: finalTopic,
            count: 0,
            error: "All sections already published or skipped.",
          };
        }
        const existingSections = Array.isArray(matchedExisting.metadata?.sections)
          ? (matchedExisting.metadata?.sections as NoteSectionItem[])
          : [];
        finalSections = [...existingSections, ...approvedIncoming];
        targetNoteId = matchedExisting.id;
      } else if (approvedIncoming.length > 0) {
        finalSections = approvedIncoming;
      }
    }

    const res = await fetch("/api/admin/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        id: targetNoteId,
        subject: effectiveSubject,
        chapter: finalChapter,
        topic: finalTopic,
        subTopic: finalSubTopic,
        summary: aiPrompt.trim(),
        status,
        sections: finalSections,
        mergeMode: editingNoteId ? "replace" : "auto",
      }),
    });

    const data = (await res.json()) as {
      success?: boolean;
      error?: string;
      action?: "created" | "merged" | "duplicate_skipped" | "conflict_review" | "updated";
      resolvedTaxonomy?: { subject: string; topic: string; subTopic: string };
      mergeReport?: { addedCount: number; skippedCount: number; conflictCount: number; targetTopic: string };
      note?: { id?: string };
    };

    if (!res.ok || !data.success) {
      return {
        ok: false,
        topic: finalTopic,
        count: 0,
        error: data.error || "Failed to save note.",
      };
    }

    if (data.note?.id) {
      setSavedGroupIds((prev) => ({ ...prev, [group.key]: String(data.note?.id) }));
    }
    setSavedGroupStatus((prev) => ({ ...prev, [group.key]: status }));

    const rt = data.resolvedTaxonomy;
    const mr = data.mergeReport;
    const label = rt ? `${rt.subject} > ${rt.topic}` : finalTopic;
    let info: string | undefined;
    if (data.action === "merged" && mr) {
      info = `Merged into "${label}" (+${mr.addedCount} new, ${mr.skippedCount} duplicate skipped${mr.conflictCount ? `, ${mr.conflictCount} conflict held` : ""}).`;
    } else if (data.action === "duplicate_skipped" && mr) {
      info = `Duplicate detected! Already exists in "${label}" (${mr.skippedCount} skipped — zero duplicate created).`;
    } else if (data.action === "conflict_review" && mr) {
      info = `Partial overlap found in "${label}" (${mr.conflictCount} conflict(s) held for review, zero duplicate created).`;
    } else if (data.action === "created") {
      info = `Created canonical note "${label}" (${finalSections.length} section(s)).`;
    }
    return { ok: true, topic: label, count: finalSections.length, info };
  };

  const handleSaveSingleGroup = async (
    group: TopicCardGroup,
    status: "draft" | "published"
  ) => {
    setSavingKey(group.key);
    setBanner(null);
    try {
      const result = await saveSingleGroupCore(group, status);
      if (!result.ok) {
        setBanner({ type: "err", text: `"${result.topic}": ${result.error}` });
      } else {
        setBanner({
          type: "ok",
          text: result.info || `Saved "${result.topic}" (${result.count} sections) as ${status}.`,
        });
        await loadExistingNotes();
      }
    } catch (err) {
      setBanner({ type: "err", text: err instanceof Error ? err.message : "Save failed." });
    } finally {
      setSavingKey(null);
    }
  };

  const handleSaveAllGroups = async (status: "draft" | "published") => {
    if (groupedNotes.length === 0) {
      setBanner({ type: "err", text: "No extracted topic cards available to save." });
      return;
    }

    setSavingKey("__ALL__");
    setBanner(null);
    let savedCount = 0;
    const errors: string[] = [];

    try {
      for (const group of groupedNotes) {
        const result = await saveSingleGroupCore(group, status);
        if (result.ok) {
          savedCount++;
        } else {
          errors.push(`${result.topic}: ${result.error}`);
        }
      }
      await loadExistingNotes();

      if (errors.length === 0) {
        setBanner({
          type: "ok",
          text: `All ${savedCount} topic card(s) saved as ${status}!`,
        });
      } else {
        setBanner({
          type: savedCount > 0 ? "ok" : "err",
          text: `Saved ${savedCount}/${groupedNotes.length} card(s). Skipped/Errors: ${errors.slice(0, 2).join(" | ")}`,
        });
      }
    } catch (err) {
      setBanner({ type: "err", text: err instanceof Error ? err.message : "Bulk save failed." });
    } finally {
      setSavingKey(null);
    }
  };

  const handleDeleteNote = async (id: string, title: string) => {
    if (!window.confirm(`Delete "${title}" permanently?`)) return;
    setBanner(null);
    try {
      const res = await fetch(`/api/admin/notes?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Delete failed.");
      }
      setBanner({ type: "ok", text: `Deleted "${title}".` });
      if (editingNoteId === id) {
        resetWorkspace();
      }
      await loadExistingNotes();
    } catch (err) {
      setBanner({ type: "err", text: err instanceof Error ? err.message : "Delete failed." });
    }
  };

  const tabs: Array<{ id: StudioTab; label: string }> = [
    { id: "sarjom-ai", label: "Sarjom AI" },
    { id: "photo", label: "Photo / Image OCR" },
    { id: "pdf-2page", label: "Large PDF (2-Page Batch)" },
    { id: "all-notes", label: `All Notes (${dbNotes.length})` },
    { id: "pyq-sync", label: "PYQ Sync Studio" },
  ];

  return (
    <div className="space-y-6">
      {/* Studio Header + External Top-Level Tabs */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 items-center gap-2 md:grid-cols-[1fr_minmax(0,auto)_1fr]">
          <div className="hidden md:block" aria-hidden="true" />
          <div className="text-center">
            <h1 className="text-2xl font-black leading-tight tracking-tight text-[#193326] sm:text-3xl">
              Admin Notes Studio
            </h1>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Sarjom AI, Photo OCR &amp; 2-Page PDF Batching · Auto Chapter/Topic Grouping &amp; Duplicate Detection
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 md:justify-end">
            {activeTab === "pyq-sync" && (
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-[#176b3c]">
              {dbNotes.length} Live Notes Indexed
            </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-[#dce8dd] pb-3">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-[#176b3c] text-white shadow-xs"
                    : "border border-[#dce8dd] bg-white text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Status Banner */}
      {banner && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-semibold ${
            banner.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          <span>{banner.text}</span>
          <button
            type="button"
            onClick={() => setBanner(null)}
            className="rounded-md px-2 py-0.5 text-xs font-bold opacity-70 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      )}

      {/* ALL NOTES TAB */}
      {activeTab === "pyq-sync" ? (
        <NotePyqSyncDrawer inline onSaved={() => { void loadExistingNotes(); }} />
      ) : activeTab === "all-notes" ? (
        <div className="space-y-4">
          <div
            data-admin-static-card="true"
            className="grid gap-3 rounded-2xl border border-[#dce8dd] bg-white p-4 sm:grid-cols-4"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, subject, chapter, or topic..."
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white sm:col-span-2"
            />
            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-[#176b3c]"
            >
              <option value="ALL">All Subjects ({availableSubjectsInDb.length})</option>
              {availableSubjectsInDb.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSubjectFilter("ALL");
                void loadExistingNotes();
              }}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Refresh List
            </button>
          </div>

          <div
            data-admin-static-card="true"
            className="rounded-2xl border border-[#dce8dd] bg-white p-5"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h2 className="text-sm font-black text-[#193326]">
                Saved Study Notes ({filteredDbNotes.length})
              </h2>
            </div>

            {loadingDb ? (
              <p className="py-6 text-center text-xs text-slate-500">Loading study notes...</p>
            ) : filteredDbNotes.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                No study notes found yet. Switch to Sarjom AI, Photo OCR, or Large PDF to create one.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredDbNotes.map((row) => {
                  const secCount = Array.isArray(row.metadata?.sections)
                    ? row.metadata.sections.length
                    : 0;
                  return (
                    <div
                      key={row.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate text-sm font-bold text-slate-900">{row.title}</p>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              row.status === "published"
                                ? "border border-emerald-200 bg-emerald-50 text-[#176b3c]"
                                : "border border-amber-200 bg-amber-50 text-amber-800"
                            }`}
                          >
                            {row.status}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {row.metadata?.subject || "General Studies"}
                          {row.metadata?.chapter ? ` · ${row.metadata.chapter}` : ""}
                          {row.metadata?.subTopic ? ` · ${row.metadata.subTopic}` : ""} · {secCount}{" "}
                          section{secCount === 1 ? "" : "s"}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleLoadNoteForEdit(row)}
                          className="rounded-lg border border-[#dce8dd] bg-[#f4faf5] px-3 py-1.5 text-xs font-bold text-[#176b3c] hover:bg-[#e5f4e8]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteNote(row.id, row.title)}
                          className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* INGESTION WORKSPACE */
        <div className="space-y-5">
          {/* Metadata Card (Optional Hints — Auto-Detected if Blank) */}
          <div
            data-admin-static-card="true"
            className="space-y-3 rounded-2xl border border-[#dce8dd] bg-white p-4 sm:p-5"
          >
            {editingNoteId && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
                <span>Editing existing note record. Save/Publish will update this note.</span>
                <button
                  type="button"
                  onClick={resetWorkspace}
                  className="rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-100"
                >
                  Start Fresh Note
                </button>
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white"
                >
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Chapter / Unit (Auto)
                </label>
                <input
                  type="text"
                  value={chapter}
                  onChange={(e) => setChapter(e.target.value)}
                  placeholder="Optional — auto-detected"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Topic Name (Auto)
                </label>
                <input
                  type="text"
                  list="notes-topic-suggestions"
                  value={topic}
                  onChange={(e) => { setTopic(e.target.value); setSubTopic(""); }}
                  placeholder="Select or type topic (PYQ taxonomy)"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white"
                />
                <datalist id="notes-topic-suggestions">
                  {getTopicsForSubject(effectiveSubject).map((tp) => (
                    <option key={tp} value={tp} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Sub-Topic (Auto)
                </label>
                <input
                  type="text"
                  list="notes-subtopic-suggestions"
                  value={subTopic}
                  onChange={(e) => setSubTopic(e.target.value)}
                  placeholder="Select or type sub-topic (PYQ taxonomy)"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white"
                />
                <datalist id="notes-subtopic-suggestions">
                  {getSubtopicsForTopic(effectiveSubject, topic).map((st) => (
                    <option key={st} value={st} />
                  ))}
                </datalist>
              </div>
            </div>

            <p className="text-[11px] text-slate-500">
              Leave Chapter, Topic, and Sub-Topic blank for multi-chapter PDFs — Sarjom AI will detect them automatically and split different chapters/topics into separate cards below.
            </p>

            {subject === "Custom Subject" && (
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Custom Subject Name
                </label>
                <input
                  type="text"
                  value={customSubjectInput}
                  onChange={(e) => setCustomSubjectInput(e.target.value)}
                  placeholder="Enter subject name (e.g. Agriculture, Ethics, Teaching Aptitude)"
                  className="w-full rounded-xl border border-[#dce8dd] bg-white px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
            )}
          </div>

          {/* Active Mode Input Card */}
          <div
            data-admin-static-card="true"
            className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5"
          >
            {activeTab === "sarjom-ai" && (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-[#193326]">
                  Sarjom AI Source Text / Syllabus Prompt
                </label>
                <textarea
                  rows={6}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Paste raw syllabus, book excerpts, or topic instructions — Sarjom AI will auto-detect chapters/topics and build exam-ready cards..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white"
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={processing}
                    onClick={() => void handleAddSarjomAiJob(true)}
                    className="rounded-xl bg-[#176b3c] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#125630] disabled:opacity-60"
                  >
                    {processing ? "Generating..." : "Generate with Sarjom AI"}
                  </button>
                  <button
                    type="button"
                    disabled={processing}
                    onClick={() => void handleAddSarjomAiJob(false)}
                    className="rounded-xl border border-[#dce8dd] bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-[#f0f7f1]"
                  >
                    + Add to Queue Only
                  </button>
                </div>
              </div>
            )}

            {activeTab === "photo" && (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-[#193326]">
                  Upload Book Pages / Handwritten Notes Photos (OCR)
                </label>
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#c8decb] bg-[#f8fbf8] px-4 py-8 text-center transition hover:border-[#176b3c]">
                  <span className="text-sm font-bold text-[#193326]">
                    Click to choose one or multiple images (PNG, JPG, WebP)
                  </span>
                  <span className="mt-1 text-xs text-slate-500">
                    Each photo is queued as an OCR batch job with automatic topic detection.
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => void handlePhotoUpload(e)}
                    className="hidden"
                  />
                </label>
              </div>
            )}

            {activeTab === "pdf-2page" && (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-[#193326]">
                  Upload Large PDF (Auto-Split into 2-Page Batches)
                </label>
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#c8decb] bg-[#f8fbf8] px-4 py-8 text-center transition hover:border-[#176b3c]">
                  <span className="text-sm font-bold text-[#193326]">
                    {slicingPdf ? "Slicing PDF into 2-page batches..." : "Click to select a PDF file"}
                  </span>
                  <span className="mt-1 text-xs text-slate-500">
                    Multi-chapter PDFs are split into 2-page chunks and automatically grouped into separate chapter/topic cards.
                  </span>
                  <input
                    type="file"
                    accept="application/pdf"
                    disabled={slicingPdf}
                    onChange={(e) => void handlePdfUpload(e)}
                    className="hidden"
                  />
                </label>
              </div>
            )}

            {/* Queue Action Bar */}
            {jobs.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
                  <span>
                    Queue: <strong className="text-slate-900">{progressStats.total}</strong>
                  </span>
                  <span>·</span>
                  <span className="text-emerald-700">Done: {progressStats.done}</span>
                  {progressStats.failed > 0 && (
                    <>
                      <span>·</span>
                      <span className="text-rose-700">Failed: {progressStats.failed}</span>
                    </>
                  )}
                  <span>·</span>
                  <span>
                    Topic Cards: <strong className="text-slate-900">{groupedNotes.length}</strong>
                  </span>
                  <span>·</span>
                  <span>
                    Sections: <strong className="text-slate-900">{allExtractedSections.length}</strong>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={processing || progressStats.pending + progressStats.failed === 0}
                    onClick={() => void runAllQueuedJobs()}
                    className="rounded-xl bg-[#176b3c] px-4 py-2 text-xs font-bold text-white hover:bg-[#125630] disabled:opacity-50"
                  >
                    {processing ? "Processing..." : "Process Queue"}
                  </button>
                  <button
                    type="button"
                    disabled={checkingDup || groupedNotes.length === 0}
                    onClick={() => void handleCheckAllDuplicates()}
                    className="rounded-xl border border-[#dce8dd] bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-[#f0f7f1] disabled:opacity-50"
                  >
                    {checkingDup ? "Checking..." : "Check All Duplicates"}
                  </button>
                  <button
                    type="button"
                    disabled={processing}
                    onClick={() => {
                      setJobs([]);
                      clearExtractionState();
                    }}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                  >
                    Clear Queue
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Batch Queue Details */}
          {jobs.length > 0 && (
            <div
              data-admin-static-card="true"
              className="space-y-2.5 rounded-2xl border border-[#dce8dd] bg-white p-5"
            >
              <h2 className="text-sm font-black text-[#193326]">Batch Queue Status</h2>
              <div className="divide-y divide-slate-100">
                {jobs.map((job) => (
                  <div
                    key={job.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-slate-800">{job.label}</p>
                      {job.error && <p className="mt-0.5 text-rose-600">{job.error}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                          job.status === "done"
                            ? "bg-emerald-50 text-emerald-700"
                            : job.status === "failed"
                            ? "bg-rose-50 text-rose-700"
                            : job.status === "running"
                            ? "bg-sky-50 text-sky-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {job.status}
                        {job.status === "done" ? ` (${job.sections.length})` : ""}
                      </span>
                      {job.status === "failed" && (
                        <button
                          type="button"
                          disabled={processing}
                          onClick={() => void handleRetrySingleJob(job)}
                          className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-50"
                        >
                          Retry
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Auto-Grouped Separate Chapter / Topic Cards */}
          {groupedNotes.length > 0 && (
            <div className="space-y-4">
              {/* Bulk Save / Publish Header Bar */}
              <div
                data-admin-static-card="true"
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#c7e0cb] bg-[#f4faf5] px-5 py-4"
              >
                <div>
                  <h2 className="text-sm font-black text-[#193326]">
                    Auto-Detected Topic Cards ({groupedNotes.length})
                  </h2>
                  <p className="text-xs text-slate-600">
                    {allExtractedSections.length} sections automatically split by Chapter &amp; Topic. Review or edit any card before saving.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={savingKey !== null}
                    onClick={() => void handleSaveAllGroups("draft")}
                    className="rounded-xl border border-[#dce8dd] bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-[#edf7f0] disabled:opacity-50"
                  >
                    {savingKey === "__ALL__" ? "Saving All..." : `Save All Draft (${groupedNotes.length})`}
                  </button>
                  <button
                    type="button"
                    disabled={savingKey !== null}
                    onClick={() => void handleSaveAllGroups("published")}
                    className="rounded-xl bg-[#176b3c] px-5 py-2 text-xs font-bold text-white hover:bg-[#125630] disabled:opacity-50"
                  >
                    {savingKey === "__ALL__" ? "Publishing All..." : `Publish All Live (${groupedNotes.length})`}
                  </button>
                </div>
              </div>

              {/* Separate Card for Each Chapter / Topic */}
              {groupedNotes.map((group, groupIdx) => {
                const fields = getGroupFields(group);
                const plan = groupMergePlans[group.key];
                const savedStatus = savedGroupStatus[group.key];
                const isSavingThis = savingKey === group.key || savingKey === "__ALL__";

                return (
                  <div
                    key={group.key}
                    data-admin-static-card="true"
                    className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-5"
                  >
                    {/* Card Top Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-[#edf7f0] px-2.5 py-1 text-[11px] font-black text-[#176b3c]">
                          Card {groupIdx + 1}
                        </span>
                        <span className="text-sm font-black text-[#193326]">
                          {effectiveSubject}: {fields.topic || "Untitled Topic"}
                        </span>
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                          {group.entries.length} section{group.entries.length === 1 ? "" : "s"}
                        </span>
                        {savedStatus && (
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                              savedStatus === "published"
                                ? "border border-emerald-200 bg-emerald-50 text-[#176b3c]"
                                : "border border-amber-200 bg-amber-50 text-amber-800"
                            }`}
                          >
                            {savedStatus}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={isSavingThis}
                          onClick={() => void handleSaveSingleGroup(group, "draft")}
                          className="rounded-xl border border-[#dce8dd] bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-[#f0f7f1] disabled:opacity-50"
                        >
                          Save Draft
                        </button>
                        <button
                          type="button"
                          disabled={isSavingThis}
                          onClick={() => void handleSaveSingleGroup(group, "published")}
                          className="rounded-xl bg-[#176b3c] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#125630] disabled:opacity-50"
                        >
                          {isSavingThis ? "Saving..." : "Publish Card"}
                        </button>
                      </div>
                    </div>

                    {/* Auto-Filled Editable Chapter / Topic / Sub-Topic */}
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-slate-500">
                          Chapter / Unit
                        </label>
                        <input
                          type="text"
                          value={fields.chapter}
                          onChange={(e) => updateGroupField(group.key, "chapter", e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-slate-500">
                          Topic Name
                        </label>
                        <input
                          type="text"
                          value={fields.topic}
                          onChange={(e) => updateGroupField(group.key, "topic", e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-slate-500">
                          Sub-Topics
                        </label>
                        <input
                          type="text"
                          value={fields.subTopic}
                          onChange={(e) => updateGroupField(group.key, "subTopic", e.target.value)}
                          placeholder="Auto sub-topics"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white"
                        />
                      </div>
                    </div>

                    {/* Per-Card Duplicate Plan (if checked) */}
                    {plan && (
                      <div className="space-y-2 rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-indigo-950">
                            Duplicate Check: {plan.status.replace(/_/g, " ")}
                          </span>
                          <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-800">
                              +{plan.summary.added} New
                            </span>
                            <span className="rounded-full bg-slate-200 px-2 py-0.5 text-slate-700">
                              {plan.summary.skipped} Skipped
                            </span>
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-amber-900">
                              {plan.summary.conflicts} Conflict(s)
                            </span>
                          </div>
                        </div>

                        {plan.decisions.map((decision, dIdx) => {
                          if (decision.action !== "REVIEW_CONFLICT") return null;
                          const cKey = `${group.key}:${dIdx}`;
                          const choice = conflictChoice[cKey] || "skip";
                          return (
                            <div
                              key={cKey}
                              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-white p-2.5"
                            >
                              <span className="font-semibold text-amber-900">
                                {Math.round(decision.similarity * 100)}% match:{" "}
                                {decision.incoming.heading}
                              </span>
                              <div className="flex gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConflictChoice((prev) => ({ ...prev, [cKey]: "skip" }))
                                  }
                                  className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                                    choice === "skip"
                                      ? "bg-slate-800 text-white"
                                      : "border border-slate-200 text-slate-700"
                                  }`}
                                >
                                  Skip
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConflictChoice((prev) => ({ ...prev, [cKey]: "append" }))
                                  }
                                  className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                                    choice === "append"
                                      ? "bg-[#176b3c] text-white"
                                      : "border border-slate-200 text-slate-700"
                                  }`}
                                >
                                  Append
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Sections inside this Topic Card */}
                    <div className="space-y-2.5">
                      {group.entries.map(({ jobId, jobLabel, idx, section }) => (
                        <div
                          key={`${jobId}-${idx}-${section.id}`}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-bold text-[#193326]">{section.heading}</h3>
                              <p className="text-[11px] font-semibold text-slate-500">
                                {section.subTopic || fields.subTopic || "Core Note"} · {jobLabel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveSection(jobId, idx)}
                              className="rounded-md border border-rose-200 bg-white px-2 py-0.5 text-[11px] font-bold text-rose-600 hover:bg-rose-50"
                            >
                              Remove
                            </button>
                          </div>
                          <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-700">
                            {section.body}
                          </p>
                          {section.trapNote && (
                            <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900">
                              Exam Trap: {section.trapNote}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}