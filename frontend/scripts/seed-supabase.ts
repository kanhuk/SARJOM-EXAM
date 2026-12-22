import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";
import { ALL_PYQ_DATASETS } from "../src/data/pyqMasterRegistry";
import { ALL_EXAM_SYLLABI } from "../src/data/examSyllabusCatalog";

const envPath = path.join(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "").trim();
    }
  }
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.error("ERROR: Supabase URL or key missing in .env.local");
  process.exit(1);
}

const supabase = createClient(url, key);

async function upsertInBatches(label: string, rows: Record<string, unknown>[], batchSize = 200) {
  console.log(`\nSeeding ${label}: ${rows.length} rows...`);
  let done = 0;
  for (let i = 0; i < rows.length; i += batchSize) {
    const chunk = rows.slice(i, i + batchSize);
    const { error } = await supabase.from("content").upsert(chunk, { onConflict: "id" });
    if (error) {
      console.error(`ERROR in ${label} batch ${i}-${i + chunk.length}:`, error.message);
      return;
    }
    done += chunk.length;
    console.log(`  ${label}: ${done} / ${rows.length}`);
  }
  console.log(`DONE: ${label} (${done} rows upserted).`);
}

async function main() {
  const syllabusRows = ALL_EXAM_SYLLABI.map((item: any) => ({
    id: `syllabus-${item.id}`,
    content_type: "syllabus",
    title: item.title,
    description: item.overview || item.summary || `${item.title} complete syllabus`,
    status: "published",
    metadata: {
      examName: item.title,
      conductingBody: item.conductingBody || "",
      stateCode: item.state || item.category || "",
      summary: item.overview || item.summary || "",
      topics: item.sections || item.papers || item.subjects || [],
    },
  }));

  const pyqRows: Record<string, unknown>[] = [];
  for (const ds of ALL_PYQ_DATASETS as any[]) {
    const questions = Array.isArray(ds.questions) ? ds.questions : [];
    for (let idx = 0; idx < questions.length; idx++) {
      const q = questions[idx];
      const qId = q.id ? String(q.id) : `${ds.id || ds.examName}-${ds.year}-${idx + 1}`;
      pyqRows.push({
        id: qId.toLowerCase().replace(/[^a-z0-9-_]/g, "-").slice(0, 120),
        content_type: "pyq",
        title: String(q.question || q.text || "").slice(0, 200),
        description: String(q.explanation || ""),
        status: "published",
        metadata: {
          year: ds.year,
          paper: ds.paper,
          examName: ds.examName,
          subject: q.subject || ds.subject || "",
          topic: q.topic || "",
          question: q.question || q.text || "",
          options: q.options || [],
          answerIndex: q.answerIndex ?? q.correctIndex ?? 0,
          explanation: q.explanation || "",
          optionExplanations: q.optionExplanations || [],
          verified: true,
          updatedAt: new Date().toISOString(),
        },
      });
    }
  }

  await upsertInBatches("syllabus", syllabusRows, 50);
  await upsertInBatches("pyq", pyqRows, 200);
}

main().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});