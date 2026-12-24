"use client";

import React, { useRef, useState } from "react";

type ExtractedPyqItem = {
  examName: string;
  year: string;
  paper: string;
  subject: string;
  topic: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  optionExplanations: string[];
};

type Props = {
  examName: string;
  year: string;
  paper: string;
  subject: string;
  onQuestionsExtracted: (items: ExtractedPyqItem[]) => void;
  onStatusBanner: (banner: { type: "ok" | "err"; text: string }) => void;
};

type PdfJsLib = {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument: (src: { data: Uint8Array }) => {
    promise: Promise<{
      numPages: number;
      getPage: (n: number) => Promise<{
        getViewport: (opts: { scale: number }) => { width: number; height: number };
        render: (opts: { canvasContext: CanvasRenderingContext2D; viewport: { width: number; height: number } }) => {
          promise: Promise<void>;
        };
      }>;
    }>;
  };
};

function parsePageSelection(spec: string, totalPages: number): number[] {
  const clean = spec.trim();
  if (!clean) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const set = new Set<number>();
  for (const part of clean.split(",")) {
    const seg = part.trim();
    if (!seg) continue;
    if (seg.includes("-")) {
      const [aStr, bStr] = seg.split("-");
      const a = Math.max(1, parseInt(aStr, 10) || 1);
      const b = Math.min(totalPages, parseInt(bStr, 10) || totalPages);
      for (let p = Math.min(a, b); p <= Math.max(a, b); p++) set.add(p);
    } else {
      const n = parseInt(seg, 10);
      if (n >= 1 && n <= totalPages) set.add(n);
    }
  }
  return Array.from(set).sort((a, b) => a - b);
}

async function loadPdfJs(): Promise<PdfJsLib> {
  const dynamicImport = new Function("u", "return import(u)") as (u: string) => Promise<PdfJsLib>;
  const pdfjs = await dynamicImport("/vendor/pdfjs/pdf.min.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = "/vendor/pdfjs/pdf.worker.min.mjs";
  return pdfjs;
}

async function compressImageFileToJpeg(file: File): Promise<{ mimeType: string; data: string }> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not decode image file."));
      el.src = url;
    });

    const maxDim = 1600;
    const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.width * ratio));
    canvas.height = Math.max(1, Math.round(img.height * ratio));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context unavailable.");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
    return { mimeType: "image/jpeg", data: dataUrl.split(",")[1] || "" };
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function renderPdfPagesToJpegs(
  pdfDoc: Awaited<ReturnType<PdfJsLib["getDocument"]>["promise"]>,
  pageNumbers: number[]
): Promise<Array<{ mimeType: string; data: string }>> {
  const out: Array<{ mimeType: string; data: string }> = [];
  for (const pageNum of pageNumbers) {
    const page = await pdfDoc.getPage(pageNum);
    const baseVp = page.getViewport({ scale: 1 });
    const targetScale = Math.min(1.6, 1450 / Math.max(baseVp.width, baseVp.height));
    const viewport = page.getViewport({ scale: targetScale });

    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(viewport.width));
    canvas.height = Math.max(1, Math.round(viewport.height));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context unavailable.");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvasContext: ctx, viewport }).promise;
    const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
    out.push({ mimeType: "image/jpeg", data: dataUrl.split(",")[1] || "" });
  }
  return out;
}


function partitionPyqsByQualityGate(items: Array<Record<string, unknown>>) {
  const ready: Array<Record<string, unknown>> = [];
  const quarantine: Array<{ item: Record<string, unknown>; reasons: string[] }> = [];
  for (const item of items) {
    const reasons: string[] = [];
    const qNum = Number(item?.questionNumber ?? 0);
    const opts = Array.isArray(item?.options) ? item.options : [];
    const ans = Number(item?.answerIndex ?? -1);
    const exp = String(item?.explanation ?? "").trim();
    const optExp = Array.isArray(item?.optionExplanations) ? item.optionExplanations.map(String) : [];
    if (!Number.isInteger(qNum) || qNum < 1) reasons.push("qNum");
    if (opts.length !== 4) reasons.push("opts");
    if (!Number.isInteger(ans) || ans < 0 || ans > 3) reasons.push("ans");
    if (exp.length < 50) reasons.push("exp");
    const uniqueOptExp = new Set(optExp.map((s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()).filter(Boolean));
    if (optExp.length !== 4 || uniqueOptExp.size < 4) reasons.push("dupOptExp");
    if (/\b(wait,|let'?s verify|according to the image)\b/i.test(exp + " " + optExp.join(" "))) reasons.push("leak");
    if (reasons.length === 0) ready.push(item);
    else quarantine.push({ item, reasons });
  }
  return { ready, quarantine };
}
void partitionPyqsByQualityGate;

export default function PyqPdfExtractorCard({
  examName,
  year,
  paper,
  subject,
  onQuestionsExtracted,
  onStatusBanner,
}: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const akInputRef = useRef<HTMLInputElement | null>(null);
  const stopRef = useRef(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [answerKeyFile, setAnswerKeyFile] = useState<File | null>(null);
  const [setHint, setSetHint] = useState("");
  const [pageRange, setPageRange] = useState("");
  const [pagesPerBatch, setPagesPerBatch] = useState<number>(1);
  const [appendMode, setAppendMode] = useState<boolean>(true);
  const [extracting, setExtracting] = useState(false);
  const [progressText, setProgressText] = useState("");
  const [progressPct, setProgressPct] = useState(0);

  function handleClearQuestionFile() {
    stopRef.current = true;
    setSelectedFile(null);
    setProgressText("");
    setProgressPct(0);
    if (inputRef.current) inputRef.current.value = "";
  }

  function handleClearAnswerKeyFile() {
    setAnswerKeyFile(null);
    if (akInputRef.current) akInputRef.current.value = "";
  }

  async function handleExtract() {
    if (!selectedFile || extracting) return;
    stopRef.current = false;
    setExtracting(true);
    setProgressPct(2);
    setProgressText("Preparing files...");

    const accumulated: ExtractedPyqItem[] = [];
    const seen = new Set<string>();

    const appendUnique = (items: ExtractedPyqItem[]) => {
      for (const item of items) {
        const key = item.question.toLowerCase().replace(/\s+/g, " ").slice(0, 140);
        if (!seen.has(key)) {
          seen.add(key);
          accumulated.push(item);
        }
      }
      onQuestionsExtracted([...accumulated]);
    };

    try {
      let pdfjs: PdfJsLib | null = null;
      let answerKeyMap: Record<string, string> = {};

      // Step A: Parse optional Official Answer Key PDF/Image first
      if (answerKeyFile) {
        setProgressText("Reading Official Answer Key PDF/Image...");
        setProgressPct(8);
        const akIsPdf =
          answerKeyFile.type === "application/pdf" || answerKeyFile.name.toLowerCase().endsWith(".pdf");

        let akImages: Array<{ mimeType: string; data: string }> = [];
        if (akIsPdf) {
          pdfjs = await loadPdfJs();
          const akBytes = new Uint8Array(await answerKeyFile.arrayBuffer());
          const akDoc = await pdfjs.getDocument({ data: akBytes }).promise;
          const akPages = Array.from({ length: Math.min(akDoc.numPages, 6) }, (_, i) => i + 1);
          akImages = await renderPdfPagesToJpegs(akDoc, akPages);
        } else {
          akImages = [await compressImageFileToJpeg(answerKeyFile)];
        }

        const akRes = await fetch("/api/admin/pyqs/parse-pdf", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            mode: "answer_key",
            images: akImages,
            setHint,
          }),
        });
        const akData = await akRes.json();
        if (!akRes.ok || !akData.success) {
          throw new Error(`Answer Key parse failed: ${akData.error || "Gemini API error"}`);
        }
        answerKeyMap = akData.answerKey || {};
        const keyCount = Object.keys(answerKeyMap).length;
        setProgressText(`Official Answer Key locked (${keyCount} keys). Starting question paper...`);
        setProgressPct(15);
      }

      // Step B: Parse Question Paper PDF/Image
      const isPdf = selectedFile.type === "application/pdf" || selectedFile.name.toLowerCase().endsWith(".pdf");

      if (!isPdf) {
        setProgressText("Compressing image & sending to Gemini AI...");
        setProgressPct(55);
        const img = await compressImageFileToJpeg(selectedFile);
        const res = await fetch("/api/admin/pyqs/parse-pdf", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            mode: "questions",
            images: [img],
            pageRangeLabel: selectedFile.name,
            examName,
            year,
            paper,
            subject,
            answerKey: answerKeyMap,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) throw new Error(data.error || "Image extraction failed.");
        appendUnique(Array.isArray(data.questions) ? data.questions : []);
        setProgressPct(100);
        setProgressText(`Done! Extracted ${accumulated.length} questions.`);
        onStatusBanner({
          type: "ok",
          text: `Extracted ${accumulated.length} questions with explanations. Review JSON below and click Import & Publish All.`,
        });
        return;
      }

      if (!pdfjs) pdfjs = await loadPdfJs();
      const bytes = new Uint8Array(await selectedFile.arrayBuffer());
      const pdfDoc = await pdfjs.getDocument({ data: bytes }).promise;
      const pages = parsePageSelection(pageRange, pdfDoc.numPages);

      if (pages.length === 0) {
        throw new Error(`No valid pages selected (PDF has ${pdfDoc.numPages} pages).`);
      }

      const chunkSize = Math.max(1, Math.min(3, pagesPerBatch));
      const chunks: number[][] = [];
      for (let i = 0; i < pages.length; i += chunkSize) {
        chunks.push(pages.slice(i, i + chunkSize));
      }

      const basePct = answerKeyFile ? 15 : 5;
      for (let idx = 0; idx < chunks.length; idx++) {
        if (stopRef.current) {
          setProgressText(`Stopped at batch ${idx}/${chunks.length}. Kept ${accumulated.length} extracted questions.`);
          break;
        }

        const chunk = chunks[idx];
        const label = chunk.length === 1 ? `Page ${chunk[0]}` : `Pages ${chunk[0]}-${chunk[chunk.length - 1]}`;
        setProgressText(`Rendering ${label} (Batch ${idx + 1}/${chunks.length})...`);

        const chunkImages = await renderPdfPagesToJpegs(pdfDoc, chunk);

        setProgressText(
          `Gemini AI extracting ${label} (Batch ${idx + 1}/${chunks.length}) ? ${accumulated.length} Qs so far...`
        );

        let res: Response | null = null;
        let data: {
          success?: boolean;
          error?: string;
          questions?: ExtractedPyqItem[];
          model?: string;
          rawCount?: number;
        } = {};

        for (let attempt = 0; attempt < 3; attempt++) {
          res = await fetch("/api/admin/pyqs/parse-pdf", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              mode: "questions",
              images: chunkImages,
              pageRangeLabel: label,
              examName,
              year,
              paper,
              subject,
              answerKey: answerKeyMap,
            }),
          });

          data = await res.json().catch(() => ({}));
          if (res.ok && data.success) break;

          if ((res.status === 429 || res.status >= 500) && attempt < 2) {
            setProgressText(`${label} rate-limited (${res.status}), retrying (${attempt + 2}/3)...`);
            await new Promise((r) => setTimeout(r, 2500 * (attempt + 1)));
            continue;
          }
          throw new Error(`${label} failed: ${data.error || "Gemini API error"}`);
        }

        const got = Array.isArray(data.questions) ? data.questions : [];
        appendUnique(got);
        if (got.length === 0 && (idx === chunks.length - 1 || idx >= 2)) {
          setProgressText(`Warning: ${label} returned 0 valid Qs (model: ${data.model || "unknown"}, raw: ${data.rawCount ?? 0}).`);
        }

        const pct = Math.round(basePct + ((idx + 1) / chunks.length) * (100 - basePct));
        setProgressPct(pct);
      }

      if (!stopRef.current) {
        const keyCount = Object.keys(answerKeyMap).length;
        const keyNote = keyCount > 0 ? ` (matched against ${keyCount} official keys)` : "";
        setProgressText(`Complete! Extracted ${accumulated.length} questions from ${pages.length} pages${keyNote}.`);
        onStatusBanner({
          type: "ok",
          text: `Extracted ${accumulated.length} PYQs with detailed explanations from "${selectedFile.name}"${keyNote}. Review JSON below & click Import & Publish All.`,
        });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "PDF extraction failed.";
      setProgressText(`Error: ${msg}`);
      onStatusBanner({ type: "err", text: msg });
    } finally {
      setExtracting(false);
    }
  }

  return (
    <div className="flex flex-col justify-between space-y-3 rounded-xl border border-indigo-200 bg-indigo-50/40 p-4">
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold text-[#193326]">PDF / Image AI Extractor (Gemini)</p>
          {selectedFile && !extracting && (
            <button
              type="button"
              onClick={handleClearQuestionFile}
              className="rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-50"
            >
              Delete Question PDF
            </button>
          )}
        </div>

        {/* Box 1: Question Paper PDF / Image */}
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-indigo-200 bg-white px-3 py-3.5 text-center transition hover:border-indigo-400">
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,image/png,image/jpeg,image/webp"
            disabled={extracting}
            onChange={(e) => {
              const f = e.target.files?.[0] || null;
              setSelectedFile(f);
              setProgressText("");
              setProgressPct(0);
            }}
            className="hidden"
          />
          <span className="text-xs font-bold text-indigo-900">
            {selectedFile
              ? `1. Question Paper: ${selectedFile.name} (${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB)`
              : "1. Upload Question Paper PDF / Image (Required)"}
          </span>
          <span className="mt-0.5 text-[11px] text-slate-500">
            Auto-chunks large PDFs • Reads pair tables &amp; generates 4-option explanations
          </span>
        </label>

        {/* Box 2: Optional Separate Answer Key PDF / Image */}
        <div className="flex items-center gap-2">
          <label className="flex flex-1 cursor-pointer items-center justify-between rounded-xl border border-dashed border-emerald-300 bg-white px-3 py-2 text-left transition hover:border-emerald-500">
            <input
              ref={akInputRef}
              type="file"
              accept=".pdf,image/png,image/jpeg,image/webp"
              disabled={extracting}
              onChange={(e) => setAnswerKeyFile(e.target.files?.[0] || null)}
              className="hidden"
            />
            <span className="truncate text-xs font-semibold text-emerald-900">
              {answerKeyFile
                ? `2. Answer Key: ${answerKeyFile.name}`
                : "2. Optional: Upload Separate Answer Key PDF / Image"}
            </span>
            <span className="ml-2 shrink-0 rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
              {answerKeyFile ? "Loaded" : "Optional"}
            </span>
          </label>
          {answerKeyFile && !extracting && (
            <button
              type="button"
              onClick={handleClearAnswerKeyFile}
              className="shrink-0 rounded-lg border border-rose-200 bg-white px-2.5 py-2 text-[11px] font-bold text-rose-700 hover:bg-rose-50"
            >
              Clear
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          <input
            value={pageRange}
            onChange={(e) => setPageRange(e.target.value)}
            disabled={extracting}
            placeholder="Pages (e.g. 1-10)"
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-indigo-500"
          />
          <input
            value={setHint}
            onChange={(e) => setSetHint(e.target.value)}
            disabled={extracting}
            placeholder="Key Set (e.g. Set A)"
            title="If Answer Key PDF has multiple sets (A/B/C/D), enter your paper's Set"
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-indigo-500"
          />
          <select
            value={pagesPerBatch}
            onChange={(e) => setPagesPerBatch(Number(e.target.value))}
            disabled={extracting}
            className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-indigo-500"
          >
            <option value={1}>1 pg / batch</option>
            <option value={2}>2 pg / batch</option>
            <option value={3}>3 pg / batch</option>
          </select>
        </div>

        {(extracting || progressText) && (
          <div className="space-y-1.5 rounded-lg border border-indigo-200 bg-white p-2.5">
            <div className="h-2 w-full overflow-hidden rounded-full bg-indigo-100">
              <div
                className="h-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${Math.max(4, progressPct)}%` }}
              />
            </div>
            <p className="text-[11px] font-semibold text-slate-700">{progressText}</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-end gap-2">
        {extracting && (
          <button
            type="button"
            onClick={() => {
              stopRef.current = true;
            }}
            className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-800 hover:bg-rose-100"
          >
            Stop
          </button>
        )}
        <button
          type="button"
          disabled={!selectedFile || extracting}
          onClick={handleExtract}
          className="rounded-lg bg-indigo-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-indigo-800 disabled:opacity-50"
        >
          {extracting ? "Extracting with Gemini..." : "Extract PYQs from PDF → JSON"}
        </button>
      </div>
    </div>
  );
}
