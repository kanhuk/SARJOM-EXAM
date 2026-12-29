import { NextRequest, NextResponse } from "next/server";
import { isValidAdminSession } from "@/lib/admin-session";
import { planNoteMerge, type NoteDocLike } from "@/lib/notes-dedup";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isValidAdminSession(req)) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      publishedNotes?: NoteDocLike[];
      incoming?: NoteDocLike;
    };

    if (!body?.incoming || !Array.isArray(body.incoming.sections)) {
      return NextResponse.json(
        { success: false, error: "Invalid incoming note payload" },
        { status: 400 }
      );
    }

    const plan = planNoteMerge(body.publishedNotes ?? [], body.incoming);
    return NextResponse.json({ success: true, plan });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Check failed" },
      { status: 500 }
    );
  }
}