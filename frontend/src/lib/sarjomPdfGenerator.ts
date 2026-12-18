export function sanitizeForHelvetica(text: string): string {
  return (text || "")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/[^\x20-\x7E\n]/g, " ")
    .replace(/ +/g, " ")
    .trim();
}

import { jsPDF } from "jspdf";

export type SarjomPdfQuestion = {
  number: number;
  examBadge?: string;
  topicBadge?: string;
  question: string;
  questionOr?: string;
  options: string[];
  optionsOr?: string[];
  answerIndex: number;
  explanation?: string;
};

export type SarjomPdfOptions = {
  preview?: boolean;
  filename: string;
  badgeLabel: string;
  subtitle: string;
  titleLabel: string;
  topicLabel?: string;
  subTopicLabel?: string;
  examSourceLabel: string;
  modeLabel: string;
  withAnswers: boolean;
  questions: SarjomPdfQuestion[];
};

function toCleanAscii(raw: unknown): string {
  const src = String(raw ?? "")
    .replace(/\^\{\\circ\}|\\circ|°/g, " deg ")
    .replace(/\\prime/g, "'")
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1/$2")
    .replace(/\\times/g, "x")
    .replace(/\\div/g, "/");

  let out = "";
  for (let i = 0; i < src.length; i++) {
    const code = src.charCodeAt(i);
    if (code === 36) continue; // Strip all $ symbols
    if (code >= 32 && code <= 126) {
      out += src[i];
    } else {
      out += " ";
    }
  }
  return out.replace(/\s+/g, " ").trim();
}

async function loadLogoBase64(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === "string" ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function generateSarjomProPdf(rawOpts: SarjomPdfOptions): Promise<void> {
  const opts: SarjomPdfOptions = {
    ...rawOpts,
    filename: toCleanAscii(rawOpts.filename),
    badgeLabel: toCleanAscii(rawOpts.badgeLabel),
    subtitle: toCleanAscii(rawOpts.subtitle),
    titleLabel: toCleanAscii(rawOpts.titleLabel),
    topicLabel: rawOpts.topicLabel ? toCleanAscii(rawOpts.topicLabel) : "",
    subTopicLabel: rawOpts.subTopicLabel ? toCleanAscii(rawOpts.subTopicLabel) : "",
    examSourceLabel: toCleanAscii(rawOpts.examSourceLabel),
    modeLabel: toCleanAscii(rawOpts.modeLabel),
    questions: rawOpts.questions.map((q) => ({
      ...q,
      examBadge: q.examBadge ? toCleanAscii(q.examBadge) : "",
      topicBadge: q.topicBadge ? toCleanAscii(q.topicBadge) : "",
      question: toCleanAscii(q.question),
      options: q.options.map((o) => toCleanAscii(o)),
      explanation: q.explanation ? toCleanAscii(q.explanation) : "",
    })),
  };

  const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  const margin = 8;
  const frameX = margin;
  const frameY = margin;
  const frameW = pageW - margin * 2;
  const footerH = 7;
  const frameH = pageH - margin * 2;
  const contentLeft = frameX + 4.5;
  const contentRight = frameX + frameW - 4.5;
  const contentW = contentRight - contentLeft;
  const topStartY = frameY + 5;
  const bottomLimitY = frameY + frameH - footerH - 4;

  const logoDataUrl =
    typeof window !== "undefined" ? await loadLogoBase64(`${window.location.origin}/logo-rounded.png`) : null;

  let y = topStartY;

  // --- PAGE 1 MASTHEAD HEADER ---
  const mhTopH = 16;
  const mhMetaH = 7.5;
  const mhCandH = opts.withAnswers ? 0 : 7.5;
  const mhTotalH = mhTopH + mhMetaH + mhCandH;

  doc.setFillColor(242, 249, 244);
  doc.rect(contentLeft, y, contentW, mhTopH, "F");
  doc.setDrawColor(23, 107, 60);
  doc.setLineWidth(0.45);
  doc.rect(contentLeft, y, contentW, mhTotalH, "S");
  doc.line(contentLeft, y + mhTopH, contentRight, y + mhTopH);

  let brandTextX = contentLeft + 3.5;
  if (logoDataUrl) {
    try {
      doc.addImage(logoDataUrl, "PNG", contentLeft + 3, y + 2.2, 11.5, 11.5);
      brandTextX = contentLeft + 17;
    } catch {}
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13.5);
  doc.setTextColor(18, 71, 41);
  doc.text("SARJOM EXAM", brandTextX, y + 6.8);

  const titleW = doc.getTextWidth("SARJOM EXAM");
  const badgeText = opts.badgeLabel.toUpperCase();
  doc.setFontSize(6.8);
  const badgeW = doc.getTextWidth(badgeText) + 4.5;
  doc.setFillColor(23, 107, 60);
  doc.roundedRect(brandTextX + titleW + 2.5, y + 3.2, badgeW, 4.4, 1, 1, "F");
  doc.setTextColor(255, 255, 255);
  doc.text(badgeText, brandTextX + titleW + 4.7, y + 6.2);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.6);
  doc.setTextColor(71, 85, 105);
  doc.text(opts.subtitle, brandTextX, y + 12.2);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(23, 107, 60);
  doc.text("sarjomexam.in", contentRight - 3, y + 5.5, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.8);
  doc.setTextColor(30, 41, 59);
  doc.text(`Total Questions: ${opts.questions.length}`, contentRight - 3, y + 9.8, { align: "right" });
  doc.text(`Mode: ${opts.modeLabel}`, contentRight - 3, y + 13.8, { align: "right" });

  const metaY = y + mhTopH;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(30, 41, 59);
  const leftMeta = [
    `Subject: ${opts.titleLabel}`,
    opts.topicLabel ? `Topic: ${opts.topicLabel}` : "",
    opts.subTopicLabel ? `Sub-Topic: ${opts.subTopicLabel}` : "",
  ]
    .filter(Boolean)
    .join("  |  ");
  doc.text(leftMeta, contentLeft + 3.5, metaY + 5);
  doc.setTextColor(23, 107, 60);
  doc.text(`Exam Source: ${opts.examSourceLabel}`, contentRight - 3, metaY + 5, { align: "right" });

  if (!opts.withAnswers) {
    const candY = metaY + mhMetaH;
    doc.setFillColor(248, 250, 252);
    doc.rect(contentLeft + 0.3, candY, contentW - 0.6, mhCandH - 0.3, "F");
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.25);
    doc.line(contentLeft, candY, contentRight, candY);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.setTextColor(51, 65, 85);
    doc.text("Candidate Name: ____________________________", contentLeft + 3.5, candY + 5);
    doc.text("Date: ___________________", contentLeft + 92, candY + 5);
    doc.text(`Score: ________ / ${opts.questions.length}`, contentRight - 3, candY + 5, { align: "right" });
  }

  y += mhTotalH + 4.5;

  // --- RENDER QUESTIONS ---
  const letters = ["A", "B", "C", "D"];
  const colW = (contentW - 6) / 2;

  for (const q of opts.questions) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    const qLines: string[] = doc.splitTextToSize(q.question, contentW - 6);

    const optPairs: Array<[string, string]> = [];
    for (let i = 0; i < q.options.length; i += 2) {
      const leftOpt = `(${letters[i] || i + 1}) ${q.options[i]}`;
      const rightOpt = i + 1 < q.options.length ? `(${letters[i + 1] || i + 2}) ${q.options[i + 1]}` : "";
      optPairs.push([leftOpt, rightOpt]);
    }

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.7);
    let optTotalH = 0;
    const wrappedPairs = optPairs.map(([l, r]) => {
      const lLines: string[] = doc.splitTextToSize(l, colW - 3);
      const rLines: string[] = r ? doc.splitTextToSize(r, colW - 3) : [];
      const rowH = Math.max(lLines.length, rLines.length) * 3.85 + 1.1;
      optTotalH += rowH;
      return { lLines, rLines, rowH };
    });

    const expText =
      opts.withAnswers && q.explanation
        ? `Verified Key (${letters[q.answerIndex] || "A"}): ${q.explanation}`
        : "";
    const expLines: string[] = expText ? doc.splitTextToSize(expText, contentW - 6) : [];
    const expH = expLines.length > 0 ? expLines.length * 3.8 + 4 : 0;

    const headerRowH = 5.0;
    const qTextH = qLines.length * 4.05;
    const totalBlockH = headerRowH + qTextH + 1.2 + optTotalH + expH + 2.8;

    if (y + totalBlockH > bottomLimitY) {
      doc.addPage();
      y = topStartY;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    const qNumLabel = `Q${q.number}`;
    const qNumW = doc.getTextWidth(qNumLabel) + 4.5;
    doc.setFillColor(23, 107, 60);
    doc.roundedRect(contentLeft, y, qNumW, 4.4, 1, 1, "F");
    doc.setTextColor(255, 255, 255);
    doc.text(qNumLabel, contentLeft + 2.25, y + 3.1);

    let cursorX = contentLeft + qNumW + 2;
    if (q.examBadge) {
      const exW = doc.getTextWidth(q.examBadge) + 4.5;
      doc.setFillColor(240, 253, 244);
      doc.setDrawColor(187, 247, 208);
      doc.setLineWidth(0.25);
      doc.roundedRect(cursorX, y, exW, 4.4, 1, 1, "FD");
      doc.setTextColor(22, 101, 52);
      doc.text(q.examBadge, cursorX + 2.25, y + 3.1);
      cursorX += exW + 2;
    }

    if (q.topicBadge) {
      const tpW = doc.getTextWidth(q.topicBadge) + 4;
      if (cursorX + tpW <= contentRight) {
        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.25);
        doc.roundedRect(cursorX, y, tpW, 4.4, 1, 1, "FD");
        doc.setTextColor(71, 85, 105);
        doc.text(q.topicBadge, cursorX + 2, y + 3.1);
      }
    }

    y += headerRowH + 2.5;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(qLines, contentLeft, y);
    y += qTextH + 0.8;

    wrappedPairs.forEach((pair, pIdx) => {
      const leftIdx = pIdx * 2;
      const rightIdx = pIdx * 2 + 1;

      if (opts.withAnswers && leftIdx === q.answerIndex) {
        doc.setFillColor(240, 253, 244);
        doc.setDrawColor(22, 163, 74);
        doc.setLineWidth(0.3);
        doc.roundedRect(contentLeft, y - 3.1, colW - 1, pair.rowH - 0.5, 1, 1, "FD");
        doc.setFont("helvetica", "bold");
        doc.setTextColor(5, 46, 22);
      } else {
        doc.setFont("helvetica", "normal");
        doc.setTextColor(30, 41, 59);
      }
      doc.setFontSize(8.7);
      doc.text(pair.lLines, contentLeft + 1.5, y);

      if (pair.rLines.length > 0) {
        if (opts.withAnswers && rightIdx === q.answerIndex) {
          doc.setFillColor(240, 253, 244);
          doc.setDrawColor(22, 163, 74);
          doc.setLineWidth(0.3);
          doc.roundedRect(contentLeft + colW + 4, y - 3.1, colW - 1, pair.rowH - 0.5, 1, 1, "FD");
          doc.setFont("helvetica", "bold");
          doc.setTextColor(5, 46, 22);
        } else {
          doc.setFont("helvetica", "normal");
          doc.setTextColor(30, 41, 59);
        }
        doc.setFontSize(8.7);
        doc.text(pair.rLines, contentLeft + colW + 5.5, y);
      }

      y += pair.rowH;
    });

    if (expLines.length > 0) {
      doc.setFillColor(246, 251, 247);
      doc.setDrawColor(187, 247, 208);
      doc.setLineWidth(0.25);
      doc.roundedRect(contentLeft, y - 1.5, contentW, expH - 1.2, 1.2, 1.2, "FD");
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(23, 107, 60);
      doc.text(expLines, contentLeft + 2.5, y + 2.2);
      y += expH;
    }

    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.22);
    doc.line(contentLeft, y + 0.3, contentRight, y + 0.3);
    y += 2.7;
  }

  // --- END-OF-SHEET OFFICIAL ANSWER KEY PAGE ---
  if (!opts.withAnswers && opts.questions.length > 0) {
    doc.addPage();
    y = topStartY;

    const cols = 5;
    const rowsCount = Math.ceil(opts.questions.length / cols);
    const boxH = 12 + rowsCount * 7.2 + 4;

    doc.setFillColor(248, 251, 248);
    doc.setDrawColor(23, 107, 60);
    doc.setLineWidth(0.45);
    doc.roundedRect(contentLeft, y, contentW, boxH, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(23, 107, 60);
    doc.text(`SARJOM EXAM - OFFICIAL ANSWER KEY (${opts.questions.length} QUESTIONS)`, contentLeft + 4, y + 6.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    doc.text("Verified Official Key | https://sarjomexam.in", contentRight - 4, y + 6.5, { align: "right" });

    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.25);
    doc.line(contentLeft + 3, y + 9, contentRight - 3, y + 9);

    const cellGap = 2.5;
    const cellW = (contentW - 8 - cellGap * (cols - 1)) / cols;
    let gridY = y + 12;

    for (let r = 0; r < rowsCount; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        if (idx >= opts.questions.length) break;
        const item = opts.questions[idx];
        const cellX = contentLeft + 4 + c * (cellW + cellGap);

        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.25);
        doc.roundedRect(cellX, gridY, cellW, 5.6, 1, 1, "FD");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(8.2);
        doc.setTextColor(15, 23, 42);
        const ansLetter = letters[item.answerIndex] || "A";
        doc.text(`Q${item.number}: ${ansLetter}`, cellX + cellW / 2, gridY + 3.9, { align: "center" });
      }
      gridY += 7.2;
    }
  }

  // --- STAMP FULL OUTER A4 GREEN BORDER FRAME + FOOTER BAR ON EVERY PAGE ---
  const totalPages = typeof (doc as unknown as { getNumberOfPages?: () => number }).getNumberOfPages === "function" ? (doc as unknown as { getNumberOfPages: () => number }).getNumberOfPages() : ((doc.internal as unknown as { pages?: unknown[] }).pages?.length ?? 2) - 1;
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);

    doc.setDrawColor(23, 107, 60);
    doc.setLineWidth(0.45);
    doc.rect(frameX, frameY, frameW, frameH, "S");

    const footerY = frameY + frameH - footerH;
    doc.setFillColor(242, 249, 244);
    doc.setDrawColor(23, 107, 60);
    doc.setLineWidth(0.45);
    doc.rect(frameX, footerY, frameW, footerH, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.8);
    doc.setTextColor(23, 107, 60);
    doc.text("@SARJOM EXAM (Previous Year Question Bank)", frameX + 3.5, footerY + 4.7);
    doc.text(`Page ${p} of ${totalPages}`, pageW / 2, footerY + 4.7, { align: "center" });
    doc.text("https://sarjomexam.in", frameX + frameW - 3.5, footerY + 4.7, { align: "right" });
  }

  const safeFile = opts.filename.replace(/[^a-zA-Z0-9-_ ]+/g, "").replace(/\s+/g, "-");
  if (opts.preview && typeof window !== "undefined") {
    const blobUrl = doc.output("bloburl");
    window.open(blobUrl, "_blank", "noopener,noreferrer");
  } else {
    doc.save(`${safeFile || "SARJOM-EXAM"}.pdf`);
  }
}
