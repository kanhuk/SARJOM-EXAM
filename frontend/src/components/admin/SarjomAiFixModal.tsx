"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

type DraftStyle = "auto" | "en" | "bilingual" | "detailed";
type DraftScope = "missing_only" | "full";

export interface SarjomAiFixModalProps {
  formData: Record<string, unknown>;
  rawMetadata?: Record<string, unknown>;
  hasNextPending?: boolean;
  pendingRemaining?: number;
  onClose: () => void;
  onOpenFullEdit?: () => void;
  onApproved: (savedId: string, advanceNext?: boolean) => Promise<void> | void;
}

const OPTION_LABELS = ["A", "B", "C", "D"] as const;
const MAX_UPLOAD_BYTES = 3 * 1024 * 1024;
const MAX_RASTER_DIM = 1280;

function asStr(v: unknown): string {
  if (v === null || v === undefined) return "";
  if (typeof v === "string") return v.trim();
  if (typeof v === "number" || typeof v === "boolean") return String(v).trim();
  if (typeof v === "object") {
    const obj = v as Record<string, unknown>;
    const candidate = obj.text ?? obj.en ?? obj.label ?? obj.value ?? obj.option ?? "";
    return typeof candidate === "string" || typeof candidate === "number"
      ? String(candidate).trim()
      : "";
  }
  return "";
}

function normalizeOptionArray(sources: Array<unknown>): string[] {
  for (const val of sources) {
    if (Array.isArray(val) && val.some((x) => asStr(x).length > 0)) {
      return [0, 1, 2, 3].map((idx) => asStr(val[idx]));
    }
    if (typeof val === "string" && val.trim().startsWith("[")) {
      try {
        const parsed = JSON.parse(val);
        if (Array.isArray(parsed) && parsed.some((x) => asStr(x).length > 0)) {
          return [0, 1, 2, 3].map((idx) => asStr(parsed[idx]));
        }
      } catch {
        // ignore invalid JSON strings
      }
    }
  }
  return ["", "", "", ""];
}

function extractByKeys(
  form: Record<string, unknown>,
  raw: Record<string, unknown>,
  keys: string[]
): string[] {
  const candidates: Array<unknown> = [];
  for (const k of keys) {
    candidates.push(form[k]);
    candidates.push(raw[k]);
  }
  const fromArrays = normalizeOptionArray(candidates);
  if (fromArrays.some(Boolean)) return fromArrays;

  const letterKeys = ["optionA", "optionB", "optionC", "optionD"];
  const fromLetters = letterKeys.map((k) => asStr(form[k]) || asStr(raw[k]));
  if (fromLetters.some(Boolean)) return fromLetters;

  return ["", "", "", ""];
}

function pickFirstStr(
  form: Record<string, unknown>,
  raw: Record<string, unknown>,
  keys: string[]
): string {
  for (const k of keys) {
    const a = asStr(form[k]);
    if (a) return a;
    const b = asStr(raw[k]);
    if (b) return b;
  }
  return "";
}

function resolveCorrectLetter(
  form: Record<string, unknown>,
  raw: Record<string, unknown>,
  options: string[]
): { index: number; label: string } {
  const candidates = [
    form.answerIndex,
    raw.answerIndex,
    form.correctIndex,
    raw.correctIndex,
    form.correctOptionIndex,
    raw.correctOptionIndex,
    form.correctAnswer,
    raw.correctAnswer,
    form.answer,
    raw.answer,
  ];
  for (const v of candidates) {
    if (v === undefined || v === null || v === "") continue;
    if (typeof v === "number" && v >= 0 && v <= 3) {
      return { index: v, label: OPTION_LABELS[v] };
    }
    const s = String(v).trim();
    if (/^[0-3]$/.test(s)) {
      const idx = Number(s);
      return { index: idx, label: OPTION_LABELS[idx] };
    }
    const m = s.match(/^(?:option\s*)?([A-D])\)?$/i);
    if (m) {
      const idx = OPTION_LABELS.indexOf(m[1].toUpperCase() as (typeof OPTION_LABELS)[number]);
      if (idx >= 0) return { index: idx, label: OPTION_LABELS[idx] };
    }
    const textIdx = options.findIndex((o) => o && o.toLowerCase() === s.toLowerCase());
    if (textIdx >= 0) return { index: textIdx, label: OPTION_LABELS[textIdx] };
  }
  return { index: -1, label: "" };
}

function countWords(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function polishOnSave(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/(\d)\s*[–—]\s*(\d)/g, "$1-$2")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/\s+,/g, ",")
    .replace(/,\s*,+/g, ", ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function sanitizeSvg(rawSvg: string): string {
  return rawSvg
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(?:href|xlink:href)\s*=\s*["']\s*javascript:[^"']*["']/gi, "")
    .trim();
}

function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

function isRasterDataUrl(url: string): boolean {
  return /^data:image\/(?:png|jpeg|webp);base64,/i.test(url.trim());
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not read image."));
    img.src = src;
  });
}

function readAsDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsDataURL(file);
  });
}

async function svgDataUrlToPngDataUrl(svgDataUrl: string): Promise<string> {
  const img = await loadImageElement(svgDataUrl);
  const baseW = img.naturalWidth || img.width || 640;
  const baseH = img.naturalHeight || img.height || 400;
  const scale = Math.min(1, MAX_RASTER_DIM / Math.max(baseW, baseH));
  const w = Math.max(120, Math.round(baseW * scale));
  const h = Math.max(80, Math.round(baseH * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  return canvas.toDataURL("image/png");
}

async function prepareUploadedFigure(file: File): Promise<{
  imageUrl: string;
  aiDataUrl: string;
  name: string;
  sizeLabel: string;
}> {
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("File size 3 MB se chhota hona chahiye.");
  }

  const lowerName = (file.name || "pasted-figure.png").toLowerCase();
  const mime = (file.type || "").toLowerCase();
  const isSvg = mime === "image/svg+xml" || lowerName.endsWith(".svg");
  const isRaster =
    mime === "image/png" ||
    mime === "image/jpeg" ||
    mime === "image/jpg" ||
    mime === "image/webp" ||
    /\.(png|jpe?g|webp)$/.test(lowerName);

  if (!isSvg && !isRaster) {
    throw new Error("Sirf PNG, JPG, WebP, ya SVG image upload karein.");
  }

  if (isSvg) {
    const rawText = await file.text();
    const cleaned = sanitizeSvg(rawText);
    if (!/<svg[\s>]/i.test(cleaned)) {
      throw new Error("Valid SVG diagram file select karein.");
    }
    const imageUrl = `data:image/svg+xml;base64,${utf8ToBase64(cleaned)}`;
    let aiDataUrl = "";
    try {
      aiDataUrl = await svgDataUrlToPngDataUrl(imageUrl);
    } catch {
      aiDataUrl = "";
    }
    return {
      imageUrl,
      aiDataUrl,
      name: file.name || "diagram.svg",
      sizeLabel: formatBytes(file.size),
    };
  }

  const originalDataUrl = await readAsDataUrl(file);
  const img = await loadImageElement(originalDataUrl);
  const maxDim = Math.max(img.naturalWidth || 0, img.naturalHeight || 0);

  // Keep crisp small PNG/JPG/WebP directly when already compact
  if (file.size <= 450 * 1024 && maxDim <= MAX_RASTER_DIM && isRasterDataUrl(originalDataUrl)) {
    return {
      imageUrl: originalDataUrl,
      aiDataUrl: originalDataUrl,
      name: file.name || "pasted-figure.png",
      sizeLabel: formatBytes(file.size),
    };
  }

  const scale = maxDim > MAX_RASTER_DIM ? MAX_RASTER_DIM / maxDim : 1;
  const w = Math.max(1, Math.round((img.naturalWidth || 800) * scale));
  const h = Math.max(1, Math.round((img.naturalHeight || 600) * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return {
      imageUrl: originalDataUrl,
      aiDataUrl: isRasterDataUrl(originalDataUrl) ? originalDataUrl : "",
      name: file.name || "pasted-figure.png",
      sizeLabel: formatBytes(file.size),
    };
  }

  const outMime = mime === "image/jpeg" || mime === "image/jpg" ? "image/jpeg" : "image/webp";
  if (outMime === "image/jpeg") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(img, 0, 0, w, h);
  let compressed = canvas.toDataURL(outMime, 0.86);
  if (!isRasterDataUrl(compressed)) {
    compressed = canvas.toDataURL("image/png");
  }
  const approxOutBytes = Math.floor(((compressed.split(",")[1] || "").length * 3) / 4);
  return {
    imageUrl: compressed,
    aiDataUrl: compressed,
    name: file.name || "pasted-figure.webp",
    sizeLabel: `${formatBytes(approxOutBytes)} (optimized)`,
  };
}

export function SarjomAiFixModal({
  formData,
  rawMetadata = {},
  hasNextPending = false,
  pendingRemaining = 0,
  onClose,
  onOpenFullEdit,
  onApproved,
}: SarjomAiFixModalProps) {
  const id = pickFirstStr(formData, rawMetadata, ["id"]);
  const examName = pickFirstStr(formData, rawMetadata, ["examName"]);
  const year = pickFirstStr(formData, rawMetadata, ["year"]);
  const paper = pickFirstStr(formData, rawMetadata, ["paper"]);
  const subject = pickFirstStr(formData, rawMetadata, ["subject"]);
  const topic = pickFirstStr(formData, rawMetadata, ["topic"]);

  const questionEn = useMemo(
    () => pickFirstStr(formData, rawMetadata, ["question", "questionEn", "questionText", "text"]),
    [formData, rawMetadata]
  );
  const questionOr = useMemo(
    () => pickFirstStr(formData, rawMetadata, ["question_or", "questionOr", "questionOd", "odiaQuestion"]),
    [formData, rawMetadata]
  );
  const optionsEn = useMemo(
    () => extractByKeys(formData, rawMetadata, ["options", "optionsEn", "choices"]),
    [formData, rawMetadata]
  );
  const optionsOr = useMemo(
    () => extractByKeys(formData, rawMetadata, ["options_or", "optionsOr", "optionsOd", "odiaOptions"]),
    [formData, rawMetadata]
  );
  const initialImageUrl = useMemo(
    () => pickFirstStr(formData, rawMetadata, ["imageUrl", "image_url", "figureUrl"]),
    [formData, rawMetadata]
  );

  const [optOverrides, setOptOverrides] = useState<Record<number, string>>({});
  const resolvedOptions = useMemo(
    () =>
      OPTION_LABELS.map((_, idx) =>
        optOverrides[idx] !== undefined ? optOverrides[idx] : optionsEn[idx] || ""
      ),
    [optOverrides, optionsEn]
  );
  const missingOptionLabels = useMemo(
    () =>
      OPTION_LABELS.filter(
        (_, idx) => !(resolvedOptions[idx].trim() || optionsOr[idx])
      ),
    [resolvedOptions, optionsOr]
  );

  const displayOptionCount = useMemo(
    () => OPTION_LABELS.filter((_, idx) => Boolean(optionsEn[idx] || optionsOr[idx])).length,
    [optionsEn, optionsOr]
  );
  const hasEnoughOptions = displayOptionCount >= 2;

  const correctInfo = useMemo(
    () => resolveCorrectLetter(formData, rawMetadata, optionsEn),
    [formData, rawMetadata, optionsEn]
  );

  const existingExp = useMemo(
    () => pickFirstStr(formData, rawMetadata, ["explanation"]),
    [formData, rawMetadata]
  );
  const existingOptExps = useMemo(
    () => extractByKeys(formData, rawMetadata, ["optionExplanations"]),
    [formData, rawMetadata]
  );
  const isPlaceholderMain =
    /^(?:pdf\s*q\.?\s*\d+|visual\s*pending|pending|tbd|todo|n\/?a|none)\b/i.test(existingExp.trim()) ||
    (existingExp.trim().length > 0 && existingExp.trim().length < 20 && /\bq\.?\s*\d+\b/i.test(existingExp));
  const hasExistingMain = Boolean(existingExp) && !isPlaceholderMain;
  const isDeepExam = /\b(upsc|opsc\s*ocs|\bocs\b|civil\s*service|oas|ias)\b/i.test(examName);
  const hasFigureTag = /\[\s*figure\s+required\s*\]/i.test(questionEn);
  const isFigureRequired = hasFigureTag || /visual\s+pending/i.test(existingExp);
  const hasAnyExisting = hasExistingMain || existingOptExps.some(Boolean);
  const defaultScope: DraftScope = hasExistingMain ? "missing_only" : "full";

  // Figure upload states
  const [figureUrl, setFigureUrl] = useState(initialImageUrl);
  const [figureAiDataUrl, setFigureAiDataUrl] = useState(
    isRasterDataUrl(initialImageUrl) ? initialImageUrl : ""
  );
  const [figureName, setFigureName] = useState(initialImageUrl ? "Attached diagram" : "");
  const [figureSizeLabel, setFigureSizeLabel] = useState("");
  const [figureBusy, setFigureBusy] = useState(false);
  const [figureError, setFigureError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showUploadPanel, setShowUploadPanel] = useState(isFigureRequired || Boolean(initialImageUrl));
  const [stripFigureTag, setStripFigureTag] = useState(hasFigureTag);
  const [previewZoom, setPreviewZoom] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [scope, setScope] = useState<DraftScope>(defaultScope);
  const [mode, setMode] = useState<DraftStyle>("auto");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showExisting, setShowExisting] = useState(false);

  const [draftExplanation, setDraftExplanation] = useState(existingExp);
  const [draftOptions, setDraftOptions] = useState<[string, string, string, string]>([
    existingOptExps[0] || "",
    existingOptExps[1] || "",
    existingOptExps[2] || "",
    existingOptExps[3] || "",
  ]);
  const [hasDraft, setHasDraft] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const autoRanRef = useRef(false);

  const processFigureFile = useCallback(async (file: File) => {
    setFigureBusy(true);
    setFigureError(null);
    setError(null);
    try {
      const prepared = await prepareUploadedFigure(file);
      setFigureUrl(prepared.imageUrl);
      setFigureAiDataUrl(prepared.aiDataUrl);
      setFigureName(prepared.name);
      setFigureSizeLabel(prepared.sizeLabel);
      setShowUploadPanel(true);
    } catch (err: unknown) {
      setFigureError(err instanceof Error ? err.message : "Image upload fail hua.");
    } finally {
      setFigureBusy(false);
    }
  }, []);

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) void processFigureFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (figureBusy || saving) return;
    const file = e.dataTransfer.files?.[0];
    if (file) void processFigureFile(file);
  };

  const handlePasteButtonClick = async () => {
    setFigureError(null);
    if (!navigator.clipboard || typeof navigator.clipboard.read !== "function") {
      setFigureError("Direct paste browser mein supported nahi hai. Modal par click karke Ctrl+V dabayein.");
      return;
    }
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        const imgType = item.types.find((t) => t.startsWith("image/"));
        if (imgType) {
          const blob = await item.getType(imgType);
          const ext = imgType.split("/")[1]?.replace("jpeg", "jpg") || "png";
          const file = new File([blob], `pasted-figure.${ext}`, { type: imgType });
          await processFigureFile(file);
          return;
        }
      }
      setFigureError("Clipboard mein koi image nahi mili. Pehle screenshot copy karein (Win+Shift+S).");
    } catch {
      setFigureError("Direct paste blocked hai. Modal par click karke Ctrl+V dabayein.");
    }
  };

  // Global Ctrl+V listener while modal is open (only grabs image items so text pasting stays normal)
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      if (saving || figureBusy) return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i += 1) {
        const item = items[i];
        if (item.kind === "file" && item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            void processFigureFile(file);
            return;
          }
        }
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [figureBusy, processFigureFile, saving]);

  const generateDraft = useCallback(
    async (selectedMode: DraftStyle, selectedScope: DraftScope, overrideAiImg?: string) => {
      if (!hasEnoughOptions) {
        setError(
          `Options are missing on this question (${displayOptionCount}/4 found). Open Edit Full Question to add choices first.`
        );
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setLoading(true);
      setError(null);

      const aiImageToSend = overrideAiImg !== undefined ? overrideAiImg : figureAiDataUrl;

      try {
        const correctAnswerStr =
          correctInfo.index >= 0
            ? `${correctInfo.label}) ${resolvedOptions[correctInfo.index] || optionsOr[correctInfo.index] || ""}`.trim()
            : pickFirstStr(formData, rawMetadata, ["correctAnswer", "answer"]);

        const res = await fetch("/api/admin/sarjom-ai/fix-pyq", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          signal: controller.signal,
          body: JSON.stringify({
            id,
            examName,
            year,
            paper,
            subject,
            topic,
            question: stripFigureTag ? questionEn.replace(/^\s*\[\s*figure\s+required\s*\]\s*/i, "") : questionEn,
            questionOr,
            options: resolvedOptions.map((x) => x.trim()),
            optionsOr,
            correctAnswer: correctAnswerStr,
            currentExplanation: existingExp,
            currentOptionExplanations: existingOptExps,
            imageDataUrl: aiImageToSend || undefined,
            mode: selectedMode,
            scope: selectedScope,
          }),
        });

        const data = (await res.json()) as {
          success?: boolean;
          error?: string;
          draft?: { explanation: string; optionExplanations: [string, string, string, string] };
        };

        if (!res.ok || !data.success || !data.draft) {
          throw new Error(data.error || "Could not prepare a draft right now.");
        }

        if (selectedScope === "missing_only" && hasExistingMain) {
          setDraftExplanation(existingExp);
        } else {
          setDraftExplanation(data.draft.explanation);
        }
        setDraftOptions([
          data.draft.optionExplanations[0] || "",
          data.draft.optionExplanations[1] || "",
          data.draft.optionExplanations[2] || "",
          data.draft.optionExplanations[3] || "",
        ]);
        setHasDraft(true);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Could not prepare draft.");
      } finally {
        if (abortRef.current === controller) {
          setLoading(false);
        }
      }
    },
    [
      correctInfo,
      displayOptionCount,
      examName,
      existingExp,
      existingOptExps,
      figureAiDataUrl,
      formData,
      hasEnoughOptions,
      hasExistingMain,
      id,
      optionsOr,
      paper,
      questionEn,
      questionOr,
      rawMetadata,
      resolvedOptions,
      stripFigureTag,
      subject,
      topic,
      year,
    ]
  );

  useEffect(() => {
    if (autoRanRef.current) return;
    autoRanRef.current = true;
    if (isFigureRequired && !initialImageUrl) {
      return;
    }
    void generateDraft("auto", defaultScope, isRasterDataUrl(initialImageUrl) ? initialImageUrl : undefined);
    return () => {
      abortRef.current?.abort();
    };
  }, [defaultScope, generateDraft, initialImageUrl, isFigureRequired]);

  const filledOptsCount = draftOptions.filter((x) => x.trim().length > 0).length;
  const canApprove =
    hasEnoughOptions &&
    Boolean(draftExplanation.trim()) &&
    filledOptsCount === 4 &&
    !loading &&
    !saving &&
    !figureBusy;

  const handleApproveAndSave = useCallback(
    async (advanceNext: boolean) => {
      if (!canApprove) return;
      if (missingOptionLabels.length > 0) {
        setError("Missing Option " + missingOptionLabels.join(", ") + " ko upar fill karke save karein.");
        return;
      }
      setSaving(true);
      setError(null);
      try {
        const safeOptions = OPTION_LABELS.map((_, idx) =>
          optOverrides[idx] !== undefined
            ? optOverrides[idx].trim()
            : (optionsEn[idx] || optionsOr[idx] || "").trim()
        );

        const nextQuestionText =
          stripFigureTag && figureUrl && hasFigureTag
            ? questionEn.replace(/^\s*\[\s*figure\s+required\s*\]\s*/i, "").trim()
            : formData.question;

        const mergedPayload = {
          ...formData,
          question: nextQuestionText,
          imageUrl: figureUrl || "",
          options: safeOptions,
          explanation: polishOnSave(draftExplanation),
          optionExplanations: draftOptions.map((s) => polishOnSave(s)),
        };

        const res = await fetch("/api/admin/pyqs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(mergedPayload),
        });
        const data = (await res.json()) as {
          success?: boolean;
          error?: string;
          records?: Array<{ id?: string }>;
        };
        if (!res.ok || !data.success) {
          throw new Error(data.error || "Failed to save approved explanation.");
        }
        const savedId = data.records?.[0]?.id || id || "question";
        await onApproved(savedId, advanceNext);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Save failed. Draft is still open.");
      } finally {
        setSaving(false);
      }
    },
    [
      canApprove,
      draftExplanation,
      draftOptions,
      figureUrl,
      formData,
      hasFigureTag,
      id,
      missingOptionLabels,
      onApproved,
      optOverrides,
      optionsEn,
      optionsOr,
      questionEn,
      stripFigureTag,
    ]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !saving) {
        if (previewZoom) {
          setPreviewZoom(false);
          return;
        }
        abortRef.current?.abort();
        onClose();
      } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && canApprove) {
        e.preventDefault();
        void handleApproveAndSave(hasNextPending);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [canApprove, handleApproveAndSave, hasNextPending, onClose, previewZoom, saving]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Explanation Review"
    >
      <div
        data-admin-static-card="true"
        className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#dce8dd] bg-white shadow-2xl"
      >
        {/* Compact Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dce8dd] bg-[#f8fbf8] px-4 py-2.5">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span
              data-keep-white="true"
              style={{ color: "#ffffff", backgroundColor: "#176b3c" }}
              className="inline-flex items-center gap-1.5 py-0.5 pl-1 pr-2.5 text-[11px] font-extrabold tracking-wide shadow-xs"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-rounded.png"
                alt="Sarjom AI"
                width={22} height={22}
                className="h-[22px] w-[22px] shrink-0 rounded-sm object-contain"
              />
              <span>Sarjom AI</span>
            </span>
            <h3 className="text-sm font-black text-[#193326]">Explanation Review</h3>
            <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-[#176b3c]">
              {[examName, year, paper].filter(Boolean).join(" · ") || "PYQ Audit"}
            </span>
            {pendingRemaining > 0 && (
              <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                {pendingRemaining} pending
              </span>
            )}
            {id && <span className="truncate text-[11px] font-medium text-slate-500">{id}</span>}
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={() => {
              abortRef.current?.abort();
              onClose();
            }}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            ✕ Close
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
          {/* Question & Options Strip */}
          <div className="rounded-xl border border-[#dce8dd] bg-[#fbfdfb] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {[subject, topic].filter(Boolean).join(" · ") || "Question"}
              </span>
              <div className="flex items-center gap-1.5">
                {!showUploadPanel && (
                  <button
                    type="button"
                    onClick={() => setShowUploadPanel(true)}
                    className="border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600 hover:border-[#176b3c] hover:text-[#176b3c]"
                  >
                    + Attach Figure
                  </button>
                )}
                {correctInfo.label && (
                  <span className="border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-extrabold text-[#176b3c]">
                    Key: Option {correctInfo.label}
                  </span>
                )}
              </div>
            </div>
            {questionEn && (
              <p className="mt-1 text-[13px] font-bold leading-snug text-[#193326]">{questionEn}</p>
            )}
            {questionOr && questionOr !== questionEn && (
              <p className="mt-0.5 text-xs font-medium text-slate-600">{questionOr}</p>
            )}

            <div className="mt-2 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
              {OPTION_LABELS.map((label, idx) => {
                const isCorrect = correctInfo.index === idx;
                const en = optionsEn[idx];
                const or = optionsOr[idx];
                return (
                  <div
                    key={label}
                    className={`rounded-lg border px-2 py-1.5 text-xs leading-tight ${
                      isCorrect
                        ? "border-emerald-300 bg-emerald-50/90 font-bold text-emerald-950"
                        : !(en || or || (optOverrides[idx] || "").trim())
                        ? "border-amber-300 bg-amber-50/60 text-amber-900"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    <span className="mr-1 font-black">{label}.</span>
                    {!(en || or) ? (
                      <input
                        type="text"
                        value={optOverrides[idx] ?? ""}
                        onChange={(e) => {
                          const val = e.target.value;
                          setOptOverrides((prev) => ({ ...prev, [idx]: val }));
                          setError(null);
                        }}
                        placeholder={"Type Option " + label + "..."}
                        className="mt-1 w-full rounded border border-amber-300 bg-white px-1.5 py-0.5 text-xs font-medium text-slate-800 outline-none focus:border-[#176b3c]"
                      />
                    ) : (
                      <span>{en || or}</span>
                    )}
                    {en && or && en !== or && (
                      <span className="mt-0.5 block pl-3.5 text-[10px] font-normal text-slate-500">
                        {or}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Question Figure / Diagram Upload Panel */}
          {showUploadPanel && (
            <div className="rounded-xl border border-[#dce8dd] bg-[#fbfdfb] p-3">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                  Question Figure / Diagram {isFigureRequired ? "(Required for visual questions)" : "(Optional)"}
                </span>
                {figureUrl && hasFigureTag && (
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                    <input
                      type="checkbox"
                      checked={stripFigureTag}
                      onChange={(e) => setStripFigureTag(e.target.checked)}
                      className="h-3.5 w-3.5 accent-[#176b3c]"
                    />
                    Remove &quot;[Figure required]&quot; tag on save
                  </label>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml,.png,.jpg,.jpeg,.webp,.svg"
                onChange={handleFileInputChange}
                className="hidden"
              />

              <div className="grid gap-3 md:grid-cols-[1fr_220px]">
                {/* Drag & Drop + Action Buttons */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`flex flex-col justify-center rounded-xl border-2 border-dashed px-4 py-3.5 transition ${
                    isDragging
                      ? "border-[#176b3c] bg-emerald-50/70"
                      : figureUrl
                      ? "border-emerald-300 bg-emerald-50/30"
                      : "border-slate-300 bg-white"
                  }`}
                >
                  <p className="text-xs font-bold text-[#193326]">
                    {figureBusy
                      ? "Optimizing image..."
                      : figureUrl
                      ? `Attached: ${figureName || "Diagram"}${figureSizeLabel ? ` (${figureSizeLabel})` : ""}`
                      : "No figure uploaded."}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {figureUrl
                      ? "Drop a new image, browse, or press Ctrl+V to replace it."
                      : "Drag & drop image here, browse from PC, or paste a screenshot (Ctrl+V)."}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={figureBusy || saving}
                      onClick={() => fileInputRef.current?.click()}
                      data-keep-white="true"
                      style={{ color: "#ffffff", backgroundColor: "#176b3c" }}
                      className="rounded-lg px-3 py-1.5 text-xs font-extrabold transition hover:opacity-95 disabled:opacity-50"
                    >
                      {figureUrl ? "Replace Image" : "Upload Figure Image"}
                    </button>
                    <button
                      type="button"
                      disabled={figureBusy || saving}
                      onClick={() => void handlePasteButtonClick()}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-[#176b3c] hover:text-[#176b3c] disabled:opacity-50"
                    >
                      Paste from Clipboard (Ctrl+V)
                    </button>
                    {figureUrl && (
                      <button
                        type="button"
                        disabled={figureBusy || saving}
                        onClick={() => {
                          setFigureUrl("");
                          setFigureAiDataUrl("");
                          setFigureName("");
                          setFigureSizeLabel("");
                          setFigureError(null);
                        }}
                        className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <p className="mt-2 text-[10px] font-medium text-slate-400">
                    Supports PNG, JPG, WebP, SVG (Max 3 MB). Raster images are auto-optimized before saving.
                  </p>
                  {figureError && (
                    <p className="mt-1.5 text-[11px] font-bold text-rose-700">{figureError}</p>
                  )}
                </div>

                {/* Preview Thumbnail Box */}
                <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-center">
                  {figureUrl ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewZoom(true)}
                        className="group relative flex h-28 w-full items-center justify-center overflow-hidden rounded-lg border border-slate-100 bg-slate-50"
                        title="Click to enlarge"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={figureUrl}
                          alt="Question figure preview"
                          className="max-h-full max-w-full object-contain"
                        />
                      </button>
                      <span className="mt-1.5 text-[10px] font-bold text-[#176b3c]">
                        Preview ready · click to zoom
                      </span>
                    </>
                  ) : (
                    <div className="py-5">
                      <p className="text-xs font-extrabold text-slate-500">Preview Thumbnail</p>
                      <p className="mt-0.5 text-[11px] text-slate-400">No image attached</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Status Banner for Visual Questions */}
          {isFigureRequired && !figureUrl && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900">
              Figure/image pending. Please upload the required diagram above, or verify image to generate draft.
            </div>
          )}
          {isFigureRequired && figureUrl && !hasDraft && !loading && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900">
              <span>
                {figureAiDataUrl
                  ? "Figure attached. Ready to draft explanation from the uploaded diagram."
                  : "SVG attached. You can write explanation manually or retry draft."}
              </span>
              {figureAiDataUrl && (
                <button
                  type="button"
                  disabled={loading || saving || !hasEnoughOptions}
                  onClick={() => void generateDraft(mode, scope, figureAiDataUrl)}
                  data-keep-white="true"
                  style={{ color: "#ffffff", backgroundColor: "#176b3c" }}
                  className="rounded-lg px-3 py-1 text-[11px] font-extrabold transition hover:opacity-95"
                >
                  Draft Explanation from Figure
                </button>
              )}
            </div>
          )}

          {!hasEnoughOptions && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-900">
              <span>
                Only {displayOptionCount}/4 options found on this record. Add choices first so the
                explanation matches the real exam options.
              </span>
              {onOpenFullEdit && (
                <button
                  type="button"
                  onClick={onOpenFullEdit}
                  className="rounded-lg bg-amber-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-amber-700"
                >
                  Open Full Editor
                </button>
              )}
            </div>
          )}

          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {hasExistingMain && (
                <div className="mr-1.5 inline-flex overflow-hidden rounded-lg border border-[#cfe0d2]">
                  <button
                    type="button"
                    disabled={loading || saving}
                    onClick={() => {
                      setScope("missing_only");
                      setDraftExplanation(existingExp);
                      void generateDraft(mode, "missing_only");
                    }}
                    className={`px-2.5 py-1 text-[11px] font-bold transition ${
                      scope === "missing_only"
                        ? "bg-[#176b3c] text-white"
                        : "bg-white text-slate-600 hover:bg-[#f8fbf8]"
                    }`}
                    data-keep-white={scope === "missing_only" ? "true" : undefined}
                    style={scope === "missing_only" ? { color: "#ffffff" } : undefined}
                  >
                    Keep Main, Fill A–D
                  </button>
                  <button
                    type="button"
                    disabled={loading || saving}
                    onClick={() => {
                      setScope("full");
                      void generateDraft(mode, "full");
                    }}
                    className={`px-2.5 py-1 text-[11px] font-bold transition ${
                      scope === "full"
                        ? "bg-[#176b3c] text-white"
                        : "bg-white text-slate-600 hover:bg-[#f8fbf8]"
                    }`}
                    data-keep-white={scope === "full" ? "true" : undefined}
                    style={scope === "full" ? { color: "#ffffff" } : undefined}
                  >
                    Rewrite All
                  </button>
                </div>
              )}

              {(
                [
                  ["auto", "Auto"],
                  ["en", "Concise"],
                  ["bilingual", "EN + OR"],
                  ["detailed", "Detailed"],
                ] as const
              ).map(([mKey, mLabel]) => (
                <button
                  key={mKey}
                  type="button"
                  disabled={loading || saving || !hasEnoughOptions || (isFigureRequired && !figureUrl)}
                  onClick={() => {
                    setMode(mKey);
                    void generateDraft(mKey, scope);
                  }}
                  data-keep-white={mode === mKey ? "true" : undefined}
                  style={mode === mKey ? { color: "#ffffff" } : undefined}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition disabled:opacity-50 ${
                    mode === mKey
                      ? "bg-[#176b3c] text-white"
                      : "border border-[#dce8dd] bg-[#f8fbf8] text-slate-600 hover:border-[#176b3c]"
                  }`}
                >
                  {mLabel}
                </button>
              ))}
            </div>

            {hasAnyExisting && (
              <button
                type="button"
                onClick={() => setShowExisting((v) => !v)}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-50"
              >
                {showExisting ? "Hide Previous" : "View Previous"}
              </button>
            )}
          </div>

          {showExisting && hasAnyExisting && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-700">
              <p>
                <strong>Saved Main:</strong> {existingExp || "(empty)"}
              </p>
              <div className="mt-1 grid gap-1 sm:grid-cols-2">
                {OPTION_LABELS.map((label, idx) => (
                  <p key={label} className="truncate">
                    <strong>{label}:</strong> {existingOptExps[idx] || "(empty)"}
                  </p>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#cfe0d2] bg-[#f8fbf8] py-10 text-center">
              <div className="h-6 w-6 animate-spin border-2 border-[#dce8dd] border-t-[#176b3c]" />
              <p className="mt-2.5 text-xs font-extrabold text-[#193326]">
                {figureAiDataUrl
                  ? "Inspecting figure & preparing explanation draft..."
                  : "Preparing explanation draft..."}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                {scope === "missing_only"
                  ? "Keeping your main explanation intact and drafting options A–D."
                  : "Formatting concisely for exam publication."}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {/* Main Explanation */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs font-extrabold text-[#193326]">
                    <span>Main Explanation</span>
                    {scope === "missing_only" && hasExistingMain && (
                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-[#176b3c]">
                        Preserved
                      </span>
                    )}
                  </label>
                  <span className="text-[11px] font-medium text-slate-500">
                    {mode === "detailed" || (mode === "auto" && isDeepExam) ? "Detailed" : "Concise"} · {countWords(draftExplanation)} words
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={draftExplanation}
                  onChange={(e) => setDraftExplanation(e.target.value)}
                  placeholder="Main explanation..."
                  className="w-full rounded-xl border border-[#cfe0d2] bg-white px-3 py-2 text-xs leading-relaxed text-slate-800 outline-none focus:border-[#176b3c] focus:ring-2 focus:ring-[#176b3c]/15"
                />
              </div>

              {/* 4 Option Explanations in Compact 2x2 Grid */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#193326]">
                    Option Notes (A–D)
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      filledOptsCount === 4
                        ? "bg-emerald-50 text-[#176b3c]"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {filledOptsCount}/4 complete
                  </span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {OPTION_LABELS.map((label, idx) => {
                    const isCorrect = correctInfo.index === idx;
                    return (
                      <div
                        key={label}
                        className={`rounded-xl border p-2 ${
                          isCorrect
                            ? "border-emerald-300 bg-emerald-50/40"
                            : "border-slate-200 bg-white"
                        }`}
                      >
                        <label className="mb-1 flex items-center justify-between text-[11px] font-bold text-slate-700">
                          <span>
                            Option {label} {resolvedOptions[idx] ? `(${resolvedOptions[idx].slice(0, 22)})` : ""}
                            {isCorrect ? " · Key" : ""}
                          </span>
                          {!draftOptions[idx].trim() && (
                            <span className="text-[10px] text-amber-700">Required</span>
                          )}
                        </label>
                        <textarea
                          rows={2}
                          value={draftOptions[idx]}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDraftOptions((prev) => {
                              const next: [string, string, string, string] = [...prev];
                              next[idx] = val;
                              return next;
                            });
                          }}
                          className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs leading-snug text-slate-800 outline-none focus:border-[#176b3c]"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Clean Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#dce8dd] bg-[#f8fbf8] px-4 py-2.5">
          <span className="text-[11px] font-medium text-slate-500">
            Draft only. Changes publish after approval.
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              disabled={saving}
              onClick={() => {
                abortRef.current?.abort();
                onClose();
              }}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Discard
            </button>
            <button
              type="button"
              disabled={loading || saving || figureBusy || !hasEnoughOptions}
              onClick={() => void generateDraft(mode, scope)}
              className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-[#176b3c] hover:bg-emerald-100 disabled:opacity-50"
            >
              {hasDraft ? "Regenerate" : "Retry Draft"}
            </button>
            <button
              type="button"
              disabled={!canApprove}
              onClick={() => void handleApproveAndSave(false)}
              data-keep-white="true"
              style={{ color: "#ffffff" }}
              className="rounded-lg bg-[#176b3c] px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#135731] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : "Approve & Save"}
            </button>
            {hasNextPending && (
              <button
                type="button"
                disabled={!canApprove}
                onClick={() => void handleApproveAndSave(true)}
                data-keep-white="true"
                style={{ color: "#ffffff" }}
                className="rounded-lg bg-[#0f4f2b] px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#0c3f22] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? "Saving..." : "Approve & Next →"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox Zoom Preview */}
      {previewZoom && figureUrl && (
        <div
          onClick={() => setPreviewZoom(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl bg-white p-3 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="truncate text-xs font-bold text-slate-700">
                {figureName || "Question Figure"}
              </span>
              <button
                type="button"
                onClick={() => setPreviewZoom(false)}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={figureUrl}
              alt="Enlarged question figure"
              className="max-h-[78vh] w-auto rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}