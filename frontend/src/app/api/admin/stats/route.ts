import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidAdminSession } from "@/lib/admin-session";
import { ALL_EXAM_SYLLABI } from "@/data/examSyllabusCatalog";
import { odishaPoliceSi2023Paper1Questions } from "@/data/odishaPoliceSi2023Paper1";
import { odishaPoliceSi2023Paper2Questions } from "@/data/odishaPoliceSi2023Paper2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!isValidAdminSession(request)) {
    return NextResponse.json({ success: false, error: "Admin login required." }, { status: 401 });
  }

  let dbPyqs = 0;
  let dbMocks = 0;
  let pendingReports = 0;
  let dbSyllabi = 0;

  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, ""));
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    const supabase = createClient(url, key);
    const { data } = await supabase.from("content").select("content_type,status");
    if (Array.isArray(data)) {
      dbPyqs = data.filter((r) => r.content_type === "pyq").length;
      dbMocks = data.filter((r) => r.content_type === "mock").length;
      pendingReports = data.filter((r) => r.content_type === "question_report" && r.status !== "resolved").length;
      dbSyllabi = data.filter((r) => r.content_type === "syllabus").length;
    }
  }

  const staticPyqs = odishaPoliceSi2023Paper1Questions.length + odishaPoliceSi2023Paper2Questions.length;

  return NextResponse.json({
    success: true,
    stats: {
      totalPyqs: staticPyqs + dbPyqs,
      dbPyqs,
      dbMocks,
      pendingReports,
      totalSyllabi: ALL_EXAM_SYLLABI.length + dbSyllabi,
      totalExams: ALL_EXAM_SYLLABI.length,
    },
  });
}