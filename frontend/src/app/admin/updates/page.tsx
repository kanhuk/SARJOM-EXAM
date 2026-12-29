"use client";

import { AdminNoticeBanner } from "@/components/admin/AdminNoticeBanner";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BellPlus,
  Search,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Pencil,
  Trash2,
  Sparkles,
  RefreshCw,
  Upload,
  FileText,
} from "lucide-react";
import type { ExamStateGroup, ExamUpdateItem, ExamUpdateKind } from "@/data/examUpdatesCatalog";

type AdminUpdateRow = ExamUpdateItem & { source?: "supabase" | "catalog" };

const EMPTY_FORM = {
  id: "",
  slug: "",
  state: "Odisha" as ExamStateGroup,
  kind: "Notification" as ExamUpdateKind,
  examTag: "",
  title: "",
  shortNotice: "",
  authorId: "priyanshi-sahu",
  publishedOn: "",
  summary: "",
  metaDescription: "",
  syllabusSlug: "",
  pyqQuery: "",
  officialPortalLabel: "",
  officialPortalUrl: "",
  examHighlightsText: "",
  overviewText: "",
  patternNotesText: "",
  syllabusPointsText: "",
  preparationPlanText: "",
  faqsText: "",
};

export default function AdminUpdatesStudioPage() {
  const [updates, setUpdates] = useState<AdminUpdateRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [rawNoticePaste, setRawNoticePaste] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [activeTab, setActiveTab] = useState<"publish" | "list">("publish");
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [extractingFile, setExtractingFile] = useState(false);
  const [draftingPaste, setDraftingPaste] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [uploadedFileMeta, setUploadedFileMeta] = useState("");
  const [uploadedFileStatus, setUploadedFileStatus] = useState<"idle" | "processing" | "done" | "error">("idle");
  const [uploadedFileMsg, setUploadedFileMsg] = useState("");
  const [pdfPageRange, setPdfPageRange] = useState("");
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  async function fetchUpdates() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/updates", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.updates)) {
        setUpdates(data.updates);
      }
    } catch {
      // Keep existing
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void fetchUpdates();
  }, []);

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return updates;
    return updates.filter(
      (u) =>
        u.title.toLowerCase().includes(q) ||
        u.examTag.toLowerCase().includes(q) ||
        u.state.toLowerCase().includes(q) ||
        u.kind.toLowerCase().includes(q),
    );
  }, [updates, search]);

  function sanitizeHumanProse(text: string): string {
    return text
      .replace(/\s*[—–]\s*/g, ", ")
      .replace(/\s+-\s+/g, ", ")
      .replace(/,\s*,/g, ",");
  }

  function handleSmartParseNotice() {
    const raw = rawNoticePaste.trim();
    if (!raw) {
      setStatusMsg({ type: "err", text: "Pehle JSON, [SECTION] block, ya official notice text paste karein." });
      return;
    }

    const validStates: ExamStateGroup[] = ["Odisha", "Jharkhand", "All India"];
    const validKinds: ExamUpdateKind[] = [
      "Admit Card",
      "Notification",
      "Result",
      "Exam Calendar",
      "Strategy Guide",
    ];
    const looksLikeJsScript =
      /(^|\n)\s*(const|let|var)\s+[A-Za-z_$][\w$]*\s*=/.test(raw) ||
      /\b(await\s+fetch\s*\(|fetch\s*\(\s*["'`]|console\.log\s*\(|credentials\s*:\s*["'`]same-origin|JSON\.stringify\s*\()/.test(raw);

    if (looksLikeJsScript) {
      setStatusMsg({
        type: "err",
        text: "JavaScript code detected (const / fetch / console.log). Form was not modified—paste only valid JSON or notice text.",
      });
      return;
    }

    // 1. Smart JSON Auto-Fill Mode (supports optional ```json markdown fences + camelCase/snake_case)
    const unfenced = raw
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    if (unfenced.startsWith("{")) {
      let parsed: unknown;
      try {
        parsed = JSON.parse(unfenced);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Invalid JSON syntax";
        setStatusMsg({
          type: "err",
          text: `JSON parse error: ${msg}. Quotes/commas check karein (form badla nahi gaya).`,
        });
        return;
      }

      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        setStatusMsg({ type: "err", text: "JSON ek object { ... } hona chahiye." });
        return;
      }

      const obj = parsed as Record<string, unknown>;
      const pick = (...keys: string[]): unknown => {
        for (const k of keys) {
          if (Object.prototype.hasOwnProperty.call(obj, k) && obj[k] !== undefined && obj[k] !== null) {
            return obj[k];
          }
        }
        return undefined;
      };
      const pickStr = (...keys: string[]): string => {
        const v = pick(...keys);
        return typeof v === "string" ? v.trim() : "";
      };
      const toLines = (v: unknown): string => {
        if (Array.isArray(v)) {
          return v.map((x) => String(x).trim()).filter(Boolean).join("\n");
        }
        return typeof v === "string" ? v.trim() : "";
      };
      const toFaqs = (v: unknown): string => {
        if (Array.isArray(v)) {
          return v
            .filter((x): x is Record<string, unknown> => Boolean(x) && typeof x === "object")
            .map((x) => ({
              q: String(x.question || "").replace(/\r?\n+/g, " ").trim(),
              a: String(x.answer || "").replace(/\r?\n+/g, " ").trim(),
            }))
            .filter((f) => f.q && f.a)
            .map((f) => `Q: ${f.q}\nA: ${f.a}`)
            .join("\n\n");
        }
        return typeof v === "string" ? v.trim() : "";
      };

      const incomingId = pickStr("id");
      const incomingSlug = pickStr("slug");
      const incomingState = pickStr("state");
      const incomingKind = pickStr("kind", "type");
      const incomingAuthor = pickStr("authorId", "author_id");
      const incomingTitle = pickStr("title");
      const incomingShort = pickStr("shortNotice", "short_notice", "ticker");
      const incomingSummary = pickStr("summary");
      const incomingMeta = pickStr("metaDescription", "meta_description");
      const incomingTag = pickStr("examTag", "exam_tag");
      const incomingSyllabusSlug = pickStr("syllabusSlug", "syllabus_slug");
      const incomingPyq = pickStr("pyqQuery", "pyq_query");
      const incomingPortalLabel = pickStr("officialPortalLabel", "official_portal_label", "portalName");
      const incomingPortalUrl = pickStr("officialPortalUrl", "official_portal_url", "portalUrl");
      const incomingPublished = pickStr("publishedOn", "published_on");
      const incomingHighlights = toLines(pick("examHighlights", "exam_highlights", "highlights"));
      const incomingOverview = toLines(pick("overview"));
      const incomingPattern = toLines(pick("patternNotes", "pattern_notes", "pattern"));
      const incomingSyllabus = toLines(pick("syllabusPoints", "syllabus_points", "syllabus"));
      const incomingPlan = toLines(pick("preparationPlan", "preparation_plan", "checklist"));
      const incomingFaqs = toFaqs(pick("faqs"));

      setForm((prev) => {
        const samePost = Boolean(incomingSlug && prev.slug && incomingSlug === prev.slug);
        return {
          ...prev,
          id: incomingId || (samePost ? prev.id : ""),
          slug: incomingSlug || (samePost ? prev.slug : ""),
          state: validStates.includes(incomingState as ExamStateGroup)
            ? (incomingState as ExamStateGroup)
            : prev.state,
          kind: validKinds.includes(incomingKind as ExamUpdateKind)
            ? (incomingKind as ExamUpdateKind)
            : prev.kind,
          examTag: incomingTag || (samePost ? prev.examTag : ""),
          title: incomingTitle || (samePost ? prev.title : ""),
          shortNotice: incomingShort || (samePost ? prev.shortNotice : ""),
          authorId: incomingAuthor || prev.authorId,
          publishedOn: incomingPublished || (samePost ? prev.publishedOn : ""),
          summary: incomingSummary || (samePost ? prev.summary : ""),
          metaDescription: incomingMeta || (samePost ? prev.metaDescription : ""),
          syllabusSlug: incomingSyllabusSlug || (samePost ? prev.syllabusSlug : ""),
          pyqQuery: incomingPyq || incomingTag || (samePost ? prev.pyqQuery : ""),
          officialPortalLabel: incomingPortalLabel || (samePost ? prev.officialPortalLabel : ""),
          officialPortalUrl: incomingPortalUrl || (samePost ? prev.officialPortalUrl : ""),
          examHighlightsText: incomingHighlights || (samePost ? prev.examHighlightsText : ""),
          overviewText: incomingOverview || (samePost ? prev.overviewText : ""),
          patternNotesText: incomingPattern || (samePost ? prev.patternNotesText : ""),
          syllabusPointsText: incomingSyllabus || (samePost ? prev.syllabusPointsText : ""),
          preparationPlanText: incomingPlan || (samePost ? prev.preparationPlanText : ""),
          faqsText: incomingFaqs || (samePost ? prev.faqsText : ""),
        };
      });

      const faqCount = incomingFaqs ? incomingFaqs.split(/\r?\n\r?\n/).filter(Boolean).length : 0;
      setStatusMsg({
        type: "ok",
        text: `Form auto-filled from JSON (${incomingTitle ? "Title OK" : "Title missing"}, ${faqCount} FAQs). Review the Pre-Publish Check before publishing.`,
      });
      return;
    }

    // 2. Structured Section Block Parser ([STATE], [TYPE], [SLUG], [TITLE], etc.)
    if (
      /^\[(STATE|TYPE|EXAM_TAG|SLUG|TITLE|TICKER|SUMMARY|META_DESCRIPTION|AUTHOR_ID|PUBLISHED_ON|HIGHLIGHTS|OVERVIEW|PATTERN|SYLLABUS|CHECKLIST|FAQS|SYLLABUS_SLUG|PYQ_QUERY|PORTAL_NAME|PORTAL_URL)\]/im.test(
        raw,
      )
    ) {
      const sections: Record<string, string[]> = {};
      let currentKey = "";
      for (const line of raw.split(/\r?\n/)) {
        const match = line.trim().match(/^\[([A-Z_]+)\]$/);
        if (match) {
          currentKey = match[1];
          sections[currentKey] = [];
        } else if (currentKey) {
          sections[currentKey].push(line);
        }
      }
      const getRaw = (k: string) => (sections[k] || []).join("\n").trim();
      const getProse = (k: string) => sanitizeHumanProse(getRaw(k));
      const secState = getRaw("STATE");
      const secKind = getRaw("TYPE");

      setForm((prev) => ({
        ...prev,
        state: validStates.includes(secState as ExamStateGroup)
          ? (secState as ExamStateGroup)
          : prev.state,
        kind: validKinds.includes(secKind as ExamUpdateKind)
          ? (secKind as ExamUpdateKind)
          : prev.kind,
        examTag: getRaw("EXAM_TAG") || prev.examTag,
        slug: getRaw("SLUG") || prev.slug,
        title: getRaw("TITLE") || prev.title,
        shortNotice: getRaw("TICKER") || prev.shortNotice,
        authorId: getRaw("AUTHOR_ID") || prev.authorId,
        publishedOn: getRaw("PUBLISHED_ON") || prev.publishedOn,
        metaDescription: getRaw("META_DESCRIPTION") || prev.metaDescription,
        summary: getProse("SUMMARY") || prev.summary,
        examHighlightsText: getRaw("HIGHLIGHTS") || prev.examHighlightsText,
        overviewText: getProse("OVERVIEW") || prev.overviewText,
        patternNotesText: getProse("PATTERN") || prev.patternNotesText,
        syllabusPointsText: getProse("SYLLABUS") || prev.syllabusPointsText,
        preparationPlanText: getProse("CHECKLIST") || prev.preparationPlanText,
        faqsText: getRaw("FAQS") || prev.faqsText,
        syllabusSlug: getRaw("SYLLABUS_SLUG") || prev.syllabusSlug,
        pyqQuery: getRaw("PYQ_QUERY") || getRaw("EXAM_TAG") || prev.pyqQuery,
        officialPortalLabel: getRaw("PORTAL_NAME") || prev.officialPortalLabel,
        officialPortalUrl: getRaw("PORTAL_URL") || prev.officialPortalUrl,
      }));
      setStatusMsg({
        type: "ok",
        text: "Auto-filled all sections from structured block! Review details and click Publish Update.",
      });
      return;
    }

    // 3. Raw Official Notice Text Fallback
    const lines = raw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const firstLine = lines[0] || "";
    const lower = raw.toLowerCase();

    let detectedState: ExamStateGroup = "Odisha";
    if (/jharkhand|jpsc|jssc/i.test(lower)) detectedState = "Jharkhand";
    else if (/upsc|ssc|ibps|rrb|ugc net|nta|all india/i.test(lower)) detectedState = "All India";

    let detectedKind: ExamUpdateKind = "Notification";
    if (/admit card|hall ticket|admission certificate|admission letter/i.test(lower)) detectedKind = "Admit Card";
    else if (/result|merit list|cut off|cutoff|scorecard/i.test(lower)) detectedKind = "Result";
    else if (/exam date|schedule|calendar|time table/i.test(lower)) detectedKind = "Exam Calendar";
    else if (/syllabus|preparation|strategy/i.test(lower)) detectedKind = "Strategy Guide";

    let detectedTag = "";
    const tagMatch = raw.match(
      /\b(OUSSSC|CPSE|OPSC ASO|OPSC OCS|OPSC AEE|OSSC CGL|OSSC CHSL|Odisha Police|OSSSC|JPSC|JSSC|UPSC CSE|SSC CGL|UGC NET|IBPS PO|RRB NTPC)\b/i,
    );
    if (tagMatch) {
      detectedTag = /^(OUSSSC|CPSE)$/i.test(tagMatch[1]) ? "Odisha Police" : tagMatch[1];
    }

    const urlMatch = raw.match(/https?:\/\/[^\s),;]+/i);
    const detectedUrl = urlMatch ? urlMatch[0].replace(/[.,]+$/, "") : "";
    let detectedPortalLabel = "";
    if (/ousssc\.odisha\.gov\.in/i.test(detectedUrl)) detectedPortalLabel = "OUSSSC Official Portal";
    else if (/opsc\.gov\.in/i.test(detectedUrl)) detectedPortalLabel = "OPSC Official Portal";
    else if (/ossc\.gov\.in/i.test(detectedUrl)) detectedPortalLabel = "OSSC Official Portal";
    else if (/osssc\.gov\.in/i.test(detectedUrl)) detectedPortalLabel = "OSSSC Official Portal";
    else if (/jssc\.nic\.in/i.test(detectedUrl)) detectedPortalLabel = "JSSC Official Portal";
    else if (/jpsc\.gov\.in/i.test(detectedUrl)) detectedPortalLabel = "JPSC Official Portal";

    const keyValueLines = lines.filter((l) => l.includes(":") && l.indexOf(":") < 38);
    const bodyParas = lines.filter((l) => !l.includes(":") && l.length > 35).slice(0, 4);

    setForm((prev) => ({
      ...prev,
      state: detectedState,
      kind: detectedKind,
      examTag: detectedTag || prev.examTag,
      title: firstLine.slice(0, 160),
      shortNotice: firstLine.slice(0, 110),
      summary: bodyParas[0] || firstLine,
      pyqQuery: detectedTag || prev.pyqQuery,
      officialPortalLabel: detectedPortalLabel || prev.officialPortalLabel,
      officialPortalUrl: detectedUrl || prev.officialPortalUrl,
      examHighlightsText:
        keyValueLines.length > 0 ? keyValueLines.join("\n") : prev.examHighlightsText,
      overviewText: bodyParas.join("\n") || firstLine,
    }));

    setStatusMsg({
      type: "ok",
      text: "Raw notice text se fields auto-fill hui hain! Publish se pehle Title, Portal URL, Highlights aur FAQs check kar lein.",
    });
  }

  function formatFileSize(bytes: number): string {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  function parsePdfPageSelection(input: string, totalPages: number): number[] {
    const cleaned = input.trim();
    if (!cleaned) {
      return Array.from({ length: Math.min(totalPages, 6) }, (_, i) => i + 1);
    }
    const picked = new Set<number>();
    for (const token of cleaned.split(/[\s,]+/)) {
      if (!token) continue;
      const range = token.match(/^(\d+)\s*-\s*(\d+)$/);
      if (range) {
        const a = Math.max(1, Math.min(totalPages, Number(range[1])));
        const b = Math.max(1, Math.min(totalPages, Number(range[2])));
        const lo = Math.min(a, b);
        const hi = Math.max(a, b);
        for (let p = lo; p <= hi; p++) picked.add(p);
      } else if (/^\d+$/.test(token)) {
        const p = Number(token);
        if (p >= 1 && p <= totalPages) picked.add(p);
      }
    }
    if (picked.size === 0) {
      return Array.from({ length: Math.min(totalPages, 6) }, (_, i) => i + 1);
    }
    return Array.from(picked).sort((a, b) => a - b).slice(0, 12);
  }

  function handleClearUploadedFile(silent = false) {
    setUploadedFileName("");
    setUploadedFileMeta("");
    setUploadedFileStatus("idle");
    setUploadedFileMsg("");
    setPdfPageRange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    if (!silent) {
      setStatusMsg({
        type: "ok",
        text: "Attachment removed. Your form data is preserved.",
      });
    }
  }

  async function compressNoticeImage(file: File, targetBytes = 3 * 1024 * 1024): Promise<File> {
    if (!file.type.startsWith("image/") || file.size <= targetBytes) {
      return file;
    }
    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("Image load failed"));
        el.src = objectUrl;
      });

      const tiers = [
        { maxSide: 1800, quality: 0.82 },
        { maxSide: 1500, quality: 0.72 },
        { maxSide: 1200, quality: 0.60 },
        { maxSide: 1000, quality: 0.48 },
      ];
      let bestFile: File = file;

      for (const tier of tiers) {
        const scale = Math.min(1, tier.maxSide / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) break;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), "image/jpeg", tier.quality),
        );
        if (!blob) continue;
        if (blob.size < bestFile.size) {
          const outName = file.name.replace(/\.[^.]+$/, "") + ".jpg";
          bestFile = new File([blob], outName, { type: "image/jpeg" });
        }
        if (bestFile.size <= targetBytes) {
          return bestFile;
        }
      }
      return bestFile;
    } catch {
      return file;
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  async function compressLargePdfInBrowser(
    file: File,
    pageRangeInput: string,
  ): Promise<{ files: File[]; extractedText: string; summaryNote: string }> {
    type PdfTextItem = { str?: string };
    type PdfViewport = { width: number; height: number };
    type PdfPage = {
      getViewport: (opts: { scale: number }) => PdfViewport;
      render: (opts: { canvasContext: CanvasRenderingContext2D; viewport: PdfViewport }) => { promise: Promise<void> };
      getTextContent: () => Promise<{ items: PdfTextItem[] }>;
    };
    type PdfDoc = {
      numPages: number;
      getPage: (n: number) => Promise<PdfPage>;
      destroy?: () => Promise<void>;
    };
    type PdfJsModule = {
      GlobalWorkerOptions: { workerSrc: string };
      getDocument: (opts: { data: Uint8Array }) => { promise: Promise<PdfDoc> };
    };

    const dynImport = new Function("u", "return import(u)") as (u: string) => Promise<PdfJsModule>;
    const pdfjs = await dynImport("/vendor/pdfjs/pdf.min.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = "/vendor/pdfjs/pdf.worker.min.mjs";

    const buf = await file.arrayBuffer();
    const doc = await pdfjs.getDocument({ data: new Uint8Array(buf) }).promise;

    try {
      const selectedPages = parsePdfPageSelection(pageRangeInput, doc.numPages);
      const selectedSet = new Set(selectedPages);
      const tiers = [
        { maxWidth: 1400, quality: 0.72 },
        { maxWidth: 1120, quality: 0.56 },
        { maxWidth: 880, quality: 0.42 },
      ];
      const budgetBytes = 3.2 * 1024 * 1024;
      let chosenFiles: File[] = [];
      let totalChosenBytes = 0;

      for (const tier of tiers) {
        const rendered: File[] = [];
        let sum = 0;
        for (const pNum of selectedPages) {
          const page = await doc.getPage(pNum);
          const baseVp = page.getViewport({ scale: 1 });
          const scale = Math.min(2, tier.maxWidth / Math.max(1, baseVp.width));
          const vp = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(vp.width));
          canvas.height = Math.max(1, Math.round(vp.height));
          const ctx = canvas.getContext("2d");
          if (!ctx) continue;
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport: vp }).promise;
          const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob((b) => resolve(b), "image/jpeg", tier.quality),
          );
          if (!blob) continue;
          const f = new File([blob], `notice-page-${pNum}.jpg`, { type: "image/jpeg" });
          rendered.push(f);
          sum += f.size;
        }
        chosenFiles = rendered;
        totalChosenBytes = sum;
        if (sum <= budgetBytes) break;
      }

      // If still over budget (many noisy pages), keep pages until safe cap
      let includedCount = chosenFiles.length;
      if (totalChosenBytes > 3.5 * 1024 * 1024) {
        const trimmed: File[] = [];
        let acc = 0;
        for (const f of chosenFiles) {
          if (acc + f.size > 3.4 * 1024 * 1024) break;
          trimmed.push(f);
          acc += f.size;
        }
        chosenFiles = trimmed;
        totalChosenBytes = acc;
        includedCount = trimmed.length;
      }

      // Extract plain text from remaining pages (zero image MB)
      const extraTextParts: string[] = [];
      let textLen = 0;
      for (let pNum = 1; pNum <= doc.numPages && textLen < 35000; pNum++) {
        if (selectedSet.has(pNum)) continue;
        try {
          const page = await doc.getPage(pNum);
          const tc = await page.getTextContent();
          const line = tc.items
            .map((it) => String(it.str ?? "").trim())
            .filter(Boolean)
            .join(" ");
          if (line.length > 20) {
            const chunk = `[Page ${pNum}] ${line}`;
            extraTextParts.push(chunk);
            textLen += chunk.length;
          }
        } catch {
          // Ignore unreadable text layer on scanned extra pages
        }
      }

      const pageNote = `Compressed ${formatFileSize(file.size)} → ${formatFileSize(totalChosenBytes)} (${includedCount}/${doc.numPages} page images${extraTextParts.length ? ` + ${extraTextParts.length} extra text pages` : ""})`;
      return {
        files: chosenFiles,
        extractedText: extraTextParts.join("\n").slice(0, 35000),
        summaryNote: pageNote,
      };
    } finally {
      if (typeof doc.destroy === "function") {
        await doc.destroy().catch(() => undefined);
      }
    }
  }

  async function handleNoticeFileUpload(file: File) {
    const allowedExt = /\.(pdf|jpe?g|png|webp)$/i;
    const allowedMime = /^(application\/pdf|image\/jpeg|image\/png|image\/webp)$/i;
    if (!allowedMime.test(file.type) && !allowedExt.test(file.name)) {
      setUploadedFileName(file.name);
      setUploadedFileMeta(formatFileSize(file.size));
      setUploadedFileStatus("error");
      setUploadedFileMsg("Please upload a valid PDF, JPG, PNG, or WebP file.");
      setStatusMsg({
        type: "err",
        text: "Please upload a valid PDF, JPG, PNG, or WebP file.",
      });
      return;
    }

    setExtractingFile(true);
    setUploadedFileName(file.name);
    setUploadedFileMeta(formatFileSize(file.size));
    setUploadedFileStatus("processing");
    setUploadedFileMsg(
      file.size > 3.5 * 1024 * 1024
        ? `Badi file (${formatFileSize(file.size)}) compress karke is being read...`
        : "Sarjom AI is reading the notice and auto-filling the form...",
    );
    setStatusMsg({
      type: "ok",
      text: `"${file.name}" (${formatFileSize(file.size)}) is being processed...`,
    });

    try {
      const fd = new FormData();
      let metaNote = formatFileSize(file.size);
      const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);

      if (isPdf && file.size > 3.5 * 1024 * 1024) {
        try {
          const compressed = await compressLargePdfInBrowser(file, pdfPageRange);
          if (compressed.files.length === 0 && !compressed.extractedText) {
            throw new Error("PDF pages render nahi ho paaye.");
          }
          for (const pf of compressed.files) {
            fd.append("files", pf);
          }
          if (compressed.extractedText) {
            fd.append("extractedText", compressed.extractedText);
          }
          metaNote = compressed.summaryNote;
          setUploadedFileMeta(metaNote);
          setUploadedFileMsg("Extracting notice details from the compressed PDF...");
        } catch (compErr) {
          const cMsg = compErr instanceof Error ? compErr.message : "PDF compress failed";
          setUploadedFileStatus("error");
          setUploadedFileMsg(`Auto-compress error: ${cMsg}. Notice page ka screenshot upload karein ya Pages box mein "1-4" try karein.`);
          setStatusMsg({
            type: "err",
            text: `Badi PDF compress nahi ho paayi (${cMsg}).`,
          });
          return;
        }
      } else if (!isPdf) {
        const compressedImg = await compressNoticeImage(file, 3 * 1024 * 1024);
        if (compressedImg.size > 3.8 * 1024 * 1024) {
          setUploadedFileStatus("error");
          setUploadedFileMsg("Image compression ke baad bhi 3.8 MB se badi hai. Crop/screenshot upload karein.");
          setStatusMsg({ type: "err", text: "Image 3.8 MB se badi hai." });
          return;
        }
        if (compressedImg.size < file.size) {
          metaNote = `${formatFileSize(file.size)} → ${formatFileSize(compressedImg.size)}`;
          setUploadedFileMeta(metaNote);
        }
        fd.append("file", compressedImg);
      } else {
        fd.append("file", file);
      }

      const res = await fetch("/api/admin/updates/parse-file", {
        method: "POST",
        credentials: "same-origin",
        body: fd,
      });
      const json = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
        data?: Record<string, unknown>;
      };

      if (!res.ok || !json.success || !json.data) {
        const errTxt = json.error || `File auto-fill failed (HTTP ${res.status}).`;
        setUploadedFileStatus("error");
        setUploadedFileMsg(errTxt);
        setStatusMsg({ type: "err", text: errTxt });
        return;
      }

      const d = json.data;
      const toLines = (v: unknown): string =>
        Array.isArray(v)
          ? v.map((x) => String(x ?? "").trim()).filter(Boolean).join("\n")
          : typeof v === "string"
            ? v.trim()
            : "";
      const toFaqs = (v: unknown): string =>
        Array.isArray(v)
          ? v
              .filter((x): x is Record<string, unknown> => Boolean(x) && typeof x === "object")
              .map((x) => ({
                q: String(x.question ?? "").replace(/\r?\n+/g, " ").trim(),
                a: String(x.answer ?? "").replace(/\r?\n+/g, " ").trim(),
              }))
              .filter((f) => f.q && f.a)
              .map((f) => `Q: ${f.q}\nA: ${f.a}`)
              .join("\n\n")
          : "";

      const validStates: ExamStateGroup[] = ["Odisha", "Jharkhand", "All India"];
      const validKinds: ExamUpdateKind[] = [
        "Admit Card",
        "Notification",
        "Result",
        "Exam Calendar",
        "Strategy Guide",
      ];
      const nextState = String(d.state ?? "").trim();
      const nextKind = String(d.kind ?? "").trim();
      const nextTag = String(d.examTag ?? "").trim();
      const nextHighlights = toLines(d.examHighlights);
      const nextOverview = toLines(d.overview);
      const nextFaqs = toFaqs(d.faqs);

      setRawNoticePaste(JSON.stringify(d, null, 2));
      setForm((prev) => ({
        ...prev,
        id: "",
        slug: String(d.slug ?? "").trim(),
        state: validStates.includes(nextState as ExamStateGroup)
          ? (nextState as ExamStateGroup)
          : prev.state,
        kind: validKinds.includes(nextKind as ExamUpdateKind)
          ? (nextKind as ExamUpdateKind)
          : prev.kind,
        examTag: nextTag,
        title: String(d.title ?? "").trim(),
        shortNotice: String(d.shortNotice ?? "").trim(),
        authorId: String(d.authorId ?? prev.authorId).trim() || prev.authorId,
        publishedOn: "",
        summary: String(d.summary ?? "").trim(),
        metaDescription: String(d.metaDescription ?? "").trim().slice(0, 165),
        syllabusSlug: String(d.syllabusSlug ?? "").trim(),
        pyqQuery: String(d.pyqQuery ?? nextTag).trim(),
        officialPortalLabel: String(d.officialPortalLabel ?? "").trim(),
        officialPortalUrl: String(d.officialPortalUrl ?? "").trim(),
        examHighlightsText: nextHighlights,
        overviewText: nextOverview,
        patternNotesText: toLines(d.patternNotes),
        syllabusPointsText: toLines(d.syllabusPoints),
        preparationPlanText: toLines(d.preparationPlan),
        faqsText: nextFaqs,
      }));

      const hlCount = nextHighlights ? nextHighlights.split(/\r?\n/).filter(Boolean).length : 0;
      const ovCount = nextOverview ? nextOverview.split(/\r?\n/).filter(Boolean).length : 0;
      const faqCount = nextFaqs ? nextFaqs.split(/\r?\n\r?\n/).filter(Boolean).length : 0;

      setUploadedFileStatus("done");
      setUploadedFileMsg(`Extracted ✓ (${hlCount} highlights · ${ovCount} overview · ${faqCount} FAQs). You can remove the file anytime.`);
      setStatusMsg({
        type: "ok",
        text: `"${file.name}" (${metaNote}) auto-filled successfully. Review the Pre-Publish Check before publishing.`,
      });
    } catch {
      setUploadedFileStatus("error");
      setUploadedFileMsg("Network error while extracting the file. Please try again.");
      setStatusMsg({
        type: "err",
        text: "Network error while extracting the file. Please try again.",
      });
    } finally {
      setExtractingFile(false);
    }
  }

  function handleEditItem(item: AdminUpdateRow) {
    setActiveTab("publish");
    setForm({
      id: item.id,
      slug: item.slug,
      state: item.state,
      kind: item.kind,
      examTag: item.examTag,
      title: item.title,
      shortNotice: item.shortNotice || item.title,
      authorId: item.authorId || "sarjom-editorial-desk",
      publishedOn: item.publishedOn,
      summary: item.summary,
      metaDescription: item.metaDescription,
      syllabusSlug: item.syllabusSlug,
      pyqQuery: item.pyqQuery,
      officialPortalLabel: item.officialPortalLabel,
      officialPortalUrl: item.officialPortalUrl,
      examHighlightsText: item.examHighlights.join("\n"),
      overviewText: item.overview.join("\n"),
      patternNotesText: item.patternNotes.join("\n"),
      syllabusPointsText: item.syllabusPoints.join("\n"),
      preparationPlanText: item.preparationPlan.join("\n"),
      faqsText: item.faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n"),
    });
    setStatusMsg({ type: "ok", text: `Loaded "${item.examTag}" for editing.` });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDraftFromPaste() {
    if (!rawNoticePaste.trim()) {
      setStatusMsg({ type: "err", text: "Paste a notice or notification text first." });
      return;
    }
    setDraftingPaste(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/sarjom-ai/draft-update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          rawText: rawNoticePaste,
          stateHint: form.state,
          kindHint: form.kind,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
        data?: Record<string, unknown>;
      };
      if (!res.ok || !json.success || !json.data) {
        throw new Error(json.error || "Could not draft update from pasted text.");
      }
      const d = json.data;
      const lines = (v: unknown) =>
        Array.isArray(v) ? v.map((x) => String(x ?? "").trim()).filter(Boolean).join("\n") : "";
      const faqsText = Array.isArray(d.faqs)
        ? d.faqs
            .map((f) => {
              const obj = (f || {}) as Record<string, unknown>;
              const q = String(obj.question ?? "").trim();
              const a = String(obj.answer ?? "").trim();
              return q && a ? `Q: ${q}\nA: ${a}` : "";
            })
            .filter(Boolean)
            .join("\n\n")
        : "";

      setForm((prev) => ({
        ...prev,
        state: (d.state as typeof prev.state) || prev.state,
        kind: (d.kind as typeof prev.kind) || prev.kind,
        examTag: String(d.examTag ?? prev.examTag),
        title: String(d.title ?? prev.title),
        shortNotice: String(d.shortNotice ?? prev.shortNotice),
        summary: String(d.summary ?? prev.summary),
        metaDescription: String(d.metaDescription ?? prev.metaDescription),
        officialPortalLabel: String(d.officialPortalLabel ?? prev.officialPortalLabel),
        examHighlightsText: lines(d.examHighlights) || prev.examHighlightsText,
        overviewText: lines(d.overview) || prev.overviewText,
        patternNotesText: lines(d.patternNotes) || prev.patternNotesText,
        syllabusPointsText: lines(d.syllabusPoints) || prev.syllabusPointsText,
        preparationPlanText: lines(d.preparationPlan) || prev.preparationPlanText,
        faqsText: faqsText || prev.faqsText,
      }));
      setStatusMsg({ type: "ok", text: "Sarjom AI draft applied. Verify dates, vacancies, and portal link before publishing." });
    } catch (err: unknown) {
      setStatusMsg({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to draft update.",
      });
    } finally {
      setDraftingPaste(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const looksLikeCodeTitle =
      /^\s*(const|let|var|function|import|export)\b/.test(form.title) ||
      /\b(await\s+fetch\s*\(|console\.log\s*\(|JSON\.stringify\s*\()/.test(form.title);
    if (!form.title.trim()) {
      setStatusMsg({ type: "err", text: "Headline title zaroori hai." });
      return;
    }
    if (looksLikeCodeTitle) {
      setStatusMsg({
        type: "err",
        text: "JavaScript code detected in title — publish blocked. Enter a valid headline.",
      });
      return;
    }
    const portalUrlCheck = form.officialPortalUrl.trim();
    if (portalUrlCheck && !/^https?:\/\/\S+$/i.test(portalUrlCheck)) {
      setStatusMsg({
        type: "err",
        text: "Official Portal URL valid http:// ya https:// link hona chahiye.",
      });
      return;
    }
    setSaving(true);
    setStatusMsg(null);

    try {
      const res = await fetch("/api/admin/updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: form.id || undefined,
          slug: form.slug || undefined,
          state: form.state,
          kind: form.kind,
          examTag: form.examTag,
          title: form.title,
          shortNotice: form.shortNotice,
          authorId: form.authorId,
          publishedOn: form.publishedOn,
          summary: form.summary,
          metaDescription: form.metaDescription,
          syllabusSlug: form.syllabusSlug,
          pyqQuery: form.pyqQuery,
          officialPortalLabel: form.officialPortalLabel,
          officialPortalUrl: form.officialPortalUrl,
          examHighlights: form.examHighlightsText,
          overview: form.overviewText,
          patternNotes: form.patternNotesText,
          syllabusPoints: form.syllabusPointsText,
          preparationPlan: form.preparationPlanText,
          faqs: form.faqsText,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatusMsg({ type: "err", text: data.error || "Failed to publish update." });
      } else {
        setStatusMsg({
          type: "ok",
          text: `Published live! It is now synced across Homepage Live Ticker, /updates, and /exams/updates/${data.slug}`,
        });
        setForm(EMPTY_FORM);
        setRawNoticePaste("");
        handleClearUploadedFile(true);
        await fetchUpdates();
        setActiveTab("list");
      }
    } catch {
      setStatusMsg({ type: "err", text: "Network error while publishing update." });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(slug: string) {
    if (!window.confirm("Remove this Supabase update?")) return;
    try {
      const res = await fetch(`/api/admin/updates?slug=${encodeURIComponent(slug)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setStatusMsg({ type: "ok", text: "Update removed." });
        await fetchUpdates();
      } else {
        setStatusMsg({ type: "err", text: data.error || "Delete failed." });
      }
    } catch {
      setStatusMsg({ type: "err", text: "Delete failed." });
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">
            Exam Updates &amp; Alerts
          </h1>
        </div>

        <div className="flex flex-wrap items-center justify-start gap-2 border-b border-[#dce8dd] pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("publish")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === "publish"
                ? "bg-[#176b3c] text-white shadow-xs"
                : "border border-[#dce8dd] bg-white text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]"
            }`}
          >
            {form.slug ? "Edit Exam Update" : "+ Publish Update"}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("list")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === "list"
                ? "bg-[#176b3c] text-white shadow-xs"
                : "border border-[#dce8dd] bg-white text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]"
            }`}
          >
            Published Updates ({updates.length})
          </button>
        </div>
      </div>

      <AdminNoticeBanner tone={statusMsg?.type} text={statusMsg?.text} onClose={() => setStatusMsg(null)} />

      {activeTab === "publish" ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <div data-admin-static-card="true" className="flex flex-col rounded-2xl border border-[#dce7dd] bg-white p-3.5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#16804a]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>JSON / Text Auto-Fill</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {rawNoticePaste && (
                    <button
                      type="button"
                      onClick={() => setRawNoticePaste("")}
                      className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleSmartParseNotice}
                    className="rounded-lg bg-[#176b3c] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#125730]"
                  >
                    Auto-Fill Form
                  </button>
                </div>
              </div>
              <textarea
                rows={3}
                value={rawNoticePaste}
                onChange={(e) => setRawNoticePaste(e.target.value)}
                placeholder='Paste JSON { "title": "..." }, [SECTION] block, or raw notice text...'
                className="mt-2.5 min-h-[68px] w-full flex-1 resize-y rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-[11px] leading-snug text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white"
              />
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500">AI extracts fields into the form for manual review.</span>
                <button
                  type="button"
                  disabled={draftingPaste || extractingFile}
                  onClick={() => void handleDraftFromPaste()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#176b3c]/35 bg-[#f2f9f4] px-3 py-1.5 text-xs font-extrabold text-[#176b3c] shadow-2xs transition hover:border-[#176b3c] hover:bg-[#176b3c] hover:text-white disabled:opacity-50"
                >
                  <img src="/logo-rounded.png" alt="" width={18} height={18} className="h-[18px] w-[18px] shrink-0 rounded-sm object-contain" />
                  <span>{draftingPaste ? "Drafting..." : "Draft with Sarjom AI"}</span>
                </button>
              </div>
            </div>

            <div data-admin-static-card="true" className="flex flex-col rounded-2xl border border-[#dce7dd] bg-white p-3.5 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#16804a]">
                  <FileText className="h-3.5 w-3.5" />
                  <span>PDF / Image Auto-Fill</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-semibold text-slate-500">Pages</span>
                    <input
                      type="text"
                      value={pdfPageRange}
                      onChange={(e) => setPdfPageRange(e.target.value)}
                      placeholder="1-6"
                      className="w-14 rounded-lg border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-800 outline-none focus:border-[#176b3c]"
                    />
                  </div>
                  {(uploadedFileName || uploadedFileStatus !== "idle") && (
                    <button
                      type="button"
                      disabled={extractingFile}
                      onClick={() => handleClearUploadedFile(false)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2 py-1 text-[11px] font-bold text-red-700 hover:bg-red-100 disabled:opacity-50"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              </div>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingFile(true);
                }}
                onDragLeave={() => setIsDraggingFile(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingFile(false);
                  const dropped = e.dataTransfer.files?.[0];
                  if (dropped && !extractingFile) {
                    void handleNoticeFileUpload(dropped);
                  }
                }}
                className={`mt-2.5 flex min-h-[68px] flex-1 flex-col justify-center rounded-xl border border-dashed px-3 py-2 transition ${
                  isDraggingFile
                    ? "border-[#176b3c] bg-[#e9f8ee]"
                    : "border-[#9ec9ae] bg-[#f4fbf6]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2.5 sm:flex-nowrap">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#176b3c] shadow-xs">
                      {extractingFile ? (
                        <RefreshCw className="h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-[#14532d]">
                        {extractingFile
                          ? `Reading "${uploadedFileName}"...`
                          : "Drag & drop notice PDF or image"}
                      </div>
                      <div className="truncate text-[10px] text-slate-600">
                        PDF, JPG, PNG, WebP · Auto-compress
                      </div>
                    </div>
                  </div>
                  <label
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-bold text-white transition ${
                      extractingFile
                        ? "pointer-events-none bg-[#176b3c]/70"
                        : "bg-[#176b3c] hover:bg-[#125730]"
                    }`}
                  >
                    <Upload className="h-3 w-3" />
                    <span>{extractingFile ? "Reading..." : "Choose File"}</span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,image/jpeg,image/png,image/webp"
                      disabled={extractingFile}
                      className="hidden"
                      onChange={(e) => {
                        const picked = e.target.files?.[0];
                        e.target.value = "";
                        if (picked) {
                          void handleNoticeFileUpload(picked);
                        }
                      }}
                    />
                  </label>
                </div>

                {uploadedFileName && (
                  <div
                    className={`mt-2 rounded-lg border px-2.5 py-1.5 text-[10px] ${
                      uploadedFileStatus === "error"
                        ? "border-red-200 bg-red-50 text-red-700"
                        : uploadedFileStatus === "done"
                          ? "border-emerald-200 bg-white text-emerald-800"
                          : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-bold">
                      <span className="truncate">{uploadedFileName}</span>
                      {uploadedFileMeta && (
                        <span className="shrink-0 font-mono text-[9px] opacity-80">
                          {uploadedFileMeta}
                        </span>
                      )}
                    </div>
                    {uploadedFileMsg && (
                      <div className="mt-0.5 truncate leading-snug">{uploadedFileMsg}</div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-[#dfe8df] bg-white p-6 shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#193326]">
                <BellPlus className="h-5 w-5 text-[#176b3c]" />
                <span>{form.slug ? "Edit Exam Update" : "Publish New Exam Update"}</span>
              </h2>
              {form.slug && (
                <button
                  type="button"
                  onClick={() => setForm(EMPTY_FORM)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  + Switch to New Post
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">State / Region</label>
                <select
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value as ExamStateGroup })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
                >
                  <option value="Odisha">Odisha</option>
                  <option value="Jharkhand">Jharkhand</option>
                  <option value="All India">All India</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Update Type</label>
                <select
                  value={form.kind}
                  onChange={(e) => setForm({ ...form, kind: e.target.value as ExamUpdateKind })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
                >
                  <option value="Notification">Notification</option>
                  <option value="Admit Card">Admit Card</option>
                  <option value="Exam Calendar">Exam Calendar</option>
                  <option value="Result">Result</option>
                  <option value="Strategy Guide">Strategy Guide</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Exam Tag (Links Timeline)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Odisha Police, OPSC ASO"
                  value={form.examTag}
                  onChange={(e) => setForm({ ...form, examTag: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Full Headline Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. OPSC ASO Result 2026 Out, Download Merit List PDF"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Short Ticker Headline (Homepage Marquee)
                </label>
                <input
                  type="text"
                  placeholder="Short 1-line notice for top scrolling ticker"
                  value={form.shortNotice}
                  onChange={(e) => setForm({ ...form, shortNotice: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Author</label>
                <select
                  value={form.authorId}
                  onChange={(e) => setForm({ ...form, authorId: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-[#176b3c]"
                >
                  <option value="priyanshi-sahu">Priyanshi Sahu (Senior Exam Editor)</option>
                  <option value="sarjom-editorial-desk">SARJOM Editorial Desk (Live Alerts)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Executive Summary (Intro Callout) *
              </label>
              <textarea
                rows={3}
                required
                placeholder="Concise 2-3 line summary of the announcement..."
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 outline-none focus:border-[#176b3c]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Key Highlights Table Rows (One &ldquo;Label: Value&rdquo; per line)
              </label>
              <textarea
                rows={5}
                value={form.examHighlightsText}
                onChange={(e) => setForm({ ...form, examHighlightsText: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-3 font-mono text-xs text-slate-800 outline-none focus:border-[#176b3c]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Detailed Overview Paragraphs (One paragraph per line)
              </label>
              <textarea
                rows={4}
                placeholder="Explain the recruitment notice, dates, and instructions in clear paragraphs..."
                value={form.overviewText}
                onChange={(e) => setForm({ ...form, overviewText: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-800 outline-none focus:border-[#176b3c]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Exam Pattern &amp; Selection Notes (One point per line)
                </label>
                <textarea
                  rows={3}
                  value={form.patternNotesText}
                  onChange={(e) => setForm({ ...form, patternNotesText: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Important Syllabus Topics (One topic per line)
                </label>
                <textarea
                  rows={3}
                  value={form.syllabusPointsText}
                  onChange={(e) => setForm({ ...form, syllabusPointsText: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Step-by-Step Candidate Checklist (One step per line)
                </label>
                <textarea
                  rows={3}
                  value={form.preparationPlanText}
                  onChange={(e) => setForm({ ...form, preparationPlanText: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  FAQs (Format: Q: Question + newline + A: Answer, blank line between FAQs)
                </label>
                <textarea
                  rows={3}
                  placeholder={"Q: When is the exam scheduled?\nA: The exam is scheduled on..."}
                  value={form.faqsText}
                  onChange={(e) => setForm({ ...form, faqsText: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Syllabus Slug</label>
                <input
                  type="text"
                  placeholder="e.g. opsc-aso"
                  value={form.syllabusSlug}
                  onChange={(e) => setForm({ ...form, syllabusSlug: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Official Portal Name
                </label>
                <input
                  type="text"
                  value={form.officialPortalLabel}
                  onChange={(e) => setForm({ ...form, officialPortalLabel: e.target.value })}
                  placeholder="e.g. OUSSSC Official Portal"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Official Portal URL
                </label>
                <input
                  type="url"
                  value={form.officialPortalUrl}
                  onChange={(e) => setForm({ ...form, officialPortalUrl: e.target.value })}
                  placeholder="e.g. https://ousssc.odisha.gov.in"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Custom URL Slug <span className="font-normal text-slate-400">(optional, blank = auto from title)</span>
                </label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="e.g. ousssc-cpse-2024-admission-letter-notice-1270"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Meta Description <span className="font-normal text-slate-400">({form.metaDescription.length}/165)</span>
                </label>
                <input
                  type="text"
                  maxLength={165}
                  value={form.metaDescription}
                  onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                  placeholder="Concise SEO summary shown on Google (max 165 chars)"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#176b3c]"
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700">
              <div className="font-extrabold uppercase tracking-wider text-slate-500">
                Pre-Publish Check
              </div>
              <div className="mt-1.5 grid gap-1 sm:grid-cols-2">
                <div>
                  <span className="font-bold">Title:</span>{" "}
                  {form.title.trim() ? form.title.trim().slice(0, 80) : <span className="text-red-600">Missing</span>}
                </div>
                <div>
                  <span className="font-bold">Tag &amp; Type:</span>{" "}
                  {form.state} · {form.examTag || "No Tag"} · {form.kind}
                </div>
                <div>
                  <span className="font-bold">Portal:</span>{" "}
                  {form.officialPortalUrl ? (
                    <span className="text-emerald-700">{form.officialPortalUrl}</span>
                  ) : (
                    <span className="text-amber-700">Blank (fallback link lagega)</span>
                  )}
                </div>
                <div>
                  <span className="font-bold">Sections:</span>{" "}
                  {form.examHighlightsText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).length} highlights ·{" "}
                  {form.overviewText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).length} overview ·{" "}
                  {form.faqsText.trim() ? form.faqsText.trim().split(/\r?\n\r?\n/).filter(Boolean).length : 0} FAQs
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-[#176b3c] py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#125730] disabled:opacity-50"
            >
              {saving ? "Publishing Live..." : "Publish Update Live Across Portal"}
            </button>
          </form>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#dfe8df] bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-extrabold text-[#193326]">
                Published Updates ({filteredList.length})
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                All live notices, admit cards, and exam calendars synced with homepage ticker.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter by exam, state, or type..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white"
                />
              </div>
              <button
                type="button"
                onClick={() => void fetchUpdates()}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {loading ? (
              <p className="col-span-full py-8 text-center text-xs text-slate-500">Loading updates...</p>
            ) : filteredList.length === 0 ? (
              <p className="col-span-full py-8 text-center text-xs text-slate-500">No updates match your filter.</p>
            ) : (
              filteredList.map((item) => (
                <div
                  key={item.slug}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#fafcfa] p-4 transition hover:border-[#176b3c]/50"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-bold uppercase">
                      <span className="rounded bg-emerald-100 px-2 py-0.5 text-[#176b3c]">
                        {item.state} · {item.examTag} · {item.kind}
                      </span>
                      <span className="text-slate-400">
                        {item.source === "supabase" ? "LIVE DB" : "CATALOG"}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-extrabold leading-snug text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      By {item.authorName} · {item.publishedOn}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-2 border-t border-slate-200/80 pt-2.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => handleEditItem(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-[#176b3c] hover:bg-[#176b3c] hover:text-white"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Edit / Clone</span>
                    </button>
                    <Link
                      href={`/exams/updates/${item.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-700 hover:bg-slate-50"
                    >
                      <span>View Live</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                    {item.source === "supabase" && (
                      <button
                        type="button"
                        onClick={() => void handleDelete(item.slug)}
                        className="ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
