import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { ALL_EXAM_SYLLABI } from "@/data/examSyllabusCatalog";
import { odishaPoliceSi2023Paper1Questions } from "@/data/odishaPoliceSi2023Paper1";
import { odishaPoliceSi2023Paper2Questions } from "@/data/odishaPoliceSi2023Paper2";
import { opscAgAso2025Paper1Questions } from "@/data/opscAgAso2025Paper1";
import { opscAgAso2025Paper2Questions } from "@/data/opscAgAso2025Paper2";
import { opscAgAso2025Paper3Questions } from "@/data/opscAgAso2025Paper3";
import { opscAso2022Paper1Questions } from "@/data/opscAso2022Paper1";
import { opscAso2022Paper2Questions } from "@/data/opscAso2022Paper2";
import { opscAso2022Paper3Questions } from "@/data/opscAso2022Paper3";
import { opscAso2019Paper1Questions } from "@/data/opscAso2019Paper1";
import { opscAso2019Paper2Questions } from "@/data/opscAso2019Paper2";
import { opscAso2019Paper3Questions } from "@/data/opscAso2019Paper3";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request: NextRequest) {
  const catalogIds = new Set<string>([
    ...opscAso2022Paper1Questions.map((q) => String(q.id)),
    ...opscAso2022Paper2Questions.map((q) => String(q.id)),
    ...opscAso2022Paper3Questions.map((q) => String(q.id)),
    ...opscAso2019Paper1Questions.map((q) => String(q.id)),
    ...opscAso2019Paper2Questions.map((q) => String(q.id)),
    ...opscAso2019Paper3Questions.map((q) => String(q.id)),
    ...opscAgAso2025Paper1Questions.map((q) => String(q.id)),
    ...opscAgAso2025Paper2Questions.map((q) => String(q.id)),
    ...opscAgAso2025Paper3Questions.map((q) => String(q.id)),
    ...odishaPoliceSi2023Paper1Questions.map((q) => String(q.id)),
    ...odishaPoliceSi2023Paper2Questions.map((q) => String(q.id)),
  ]);

  let dbPyqs = 0;
  let customOnlyDbPyqs = 0;
  let dbMocks = 0;
  let pendingReports = 0;
  let dbSyllabi = 0;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, "");
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    const supabase = createClient(url, key);
    for (let from = 0; from < 5000; from += 1000) {
      const { data, error } = await supabase
        .from("content")
        .select("id,content_type,status")
        .range(from, from + 999);

      if (error || !data || data.length === 0) break;

      for (const r of data) {
        if (r.content_type === "pyq") {
          dbPyqs += 1;
          if (!catalogIds.has(String(r.id))) {
            customOnlyDbPyqs += 1;
          }
        } else if (r.content_type === "mock") {
          dbMocks += 1;
        } else if (r.content_type === "question_report" && r.status !== "resolved") {
          pendingReports += 1;
        } else if (r.content_type === "syllabus") {
          dbSyllabi += 1;
        }
      }

      if (data.length < 1000) break;
    }
  }

  const totalPyqs = catalogIds.size + customOnlyDbPyqs;

  return NextResponse.json({
    success: true,
    stats: {
      totalPyqs,
      dbPyqs,
      dbMocks,
      pendingReports,
      totalSyllabi: ALL_EXAM_SYLLABI.length + dbSyllabi,
      totalExams: ALL_EXAM_SYLLABI.length,
    },
  });
}
