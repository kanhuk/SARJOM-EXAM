import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getAdminSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export type StudentEnrollment = {
  id: string;
  productTitle: string;
  type: "course" | "mock_pack";
  grantedAt: string;
  expiresAt: string;
  source: "admin_grant" | "payment" | "coupon";
  amountPaid?: number;
  note?: string;
};

export async function GET(request: NextRequest) {
  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json(
      { success: false, error: "SUPABASE_SERVICE_ROLE_KEY missing on server." },
      { status: 500 }
    );
  }

  try {
    const page = Number(request.nextUrl.searchParams.get("page") || "1");
    const perPage = 100;
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage });

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    const students = (data?.users || []).map((u) => {
      const meta = (u.user_metadata || {}) as Record<string, unknown>;
      const enrollments = Array.isArray(meta.enrollments) ? (meta.enrollments as StudentEnrollment[]) : [];
      const bannedUntil = (u as unknown as { banned_until?: string | null }).banned_until;
      const isBlocked = Boolean(bannedUntil && new Date(bannedUntil).getTime() > Date.now());

      return {
        id: u.id,
        email: u.email || "",
        phone: u.phone || (typeof meta.phone === "string" ? meta.phone : ""),
        fullName:
          (typeof meta.full_name === "string" && meta.full_name.trim()) ||
          (typeof meta.name === "string" && meta.name.trim()) ||
          u.email?.split("@")[0] ||
          "Student",
        targetExam: typeof meta.target_exam === "string" ? meta.target_exam : "",
        adminNote: typeof meta.admin_note === "string" ? meta.admin_note : "",
        createdAt: u.created_at,
        lastSignInAt: u.last_sign_in_at || null,
        isBlocked,
        enrollments,
      };
    });

    return NextResponse.json({ success: true, students, total: students.length });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to load students." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Server key missing." }, { status: 500 });
  }

  try {
    const body = await request.json();
    const { userId, action } = body as { userId?: string; action?: string };
    if (!userId || !action) {
      return NextResponse.json({ success: false, error: "userId and action required." }, { status: 400 });
    }

    const { data: userRes, error: fetchErr } = await supabase.auth.admin.getUserById(userId);
    if (fetchErr || !userRes?.user) {
      return NextResponse.json({ success: false, error: fetchErr?.message || "User not found." }, { status: 404 });
    }

    const currentMeta = (userRes.user.user_metadata || {}) as Record<string, unknown>;
    const currentEnrollments = Array.isArray(currentMeta.enrollments)
      ? ([...currentMeta.enrollments] as StudentEnrollment[])
      : [];

    if (action === "grant") {
      const { productTitle, type, validityDays, amountPaid, note } = body as {
        productTitle: string;
        type: "course" | "mock_pack";
        validityDays: number;
        amountPaid?: number;
        note?: string;
      };
      if (!productTitle?.trim()) {
        return NextResponse.json({ success: false, error: "Product title is required." }, { status: 400 });
      }
      const now = new Date();
      const exp = new Date(now.getTime() + Math.max(1, Number(validityDays) || 30) * 86400000);
      const newEnrollment: StudentEnrollment = {
        id: `enr_${Date.now()}`,
        productTitle: productTitle.trim(),
        type: type === "mock_pack" ? "mock_pack" : "course",
        grantedAt: now.toISOString(),
        expiresAt: exp.toISOString(),
        source: "admin_grant",
        amountPaid: Number(amountPaid) || 0,
        note: note?.trim() || "",
      };
      const { error } = await supabase.auth.admin.updateUserById(userId, {
        user_metadata: { ...currentMeta, enrollments: [newEnrollment, ...currentEnrollments] },
      });
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      return NextResponse.json({ success: true, enrollment: newEnrollment });
    }

    if (action === "revoke") {
      const { enrollmentId } = body as { enrollmentId: string };
      const updated = currentEnrollments.filter((e) => e.id !== enrollmentId);
      const { error } = await supabase.auth.admin.updateUserById(userId, {
        user_metadata: { ...currentMeta, enrollments: updated },
      });
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      return NextResponse.json({ success: true });
    }

    if (action === "extend") {
      const { enrollmentId, extraDays } = body as { enrollmentId: string; extraDays: number };
      const days = Math.max(1, Number(extraDays) || 30);
      const updated = currentEnrollments.map((e) => {
        if (e.id !== enrollmentId) return e;
        const baseTime = Math.max(Date.now(), new Date(e.expiresAt).getTime());
        return { ...e, expiresAt: new Date(baseTime + days * 86400000).toISOString() };
      });
      const { error } = await supabase.auth.admin.updateUserById(userId, {
        user_metadata: { ...currentMeta, enrollments: updated },
      });
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      return NextResponse.json({ success: true });
    }

    if (action === "toggle_block") {
      const { block } = body as { block: boolean };
      const { error } = await supabase.auth.admin.updateUserById(userId, {
        ban_duration: block ? "876000h" : "none",
      });
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      return NextResponse.json({ success: true });
    }

    if (action === "save_note") {
      const { adminNote } = body as { adminNote: string };
      const { error } = await supabase.auth.admin.updateUserById(userId, {
        user_metadata: { ...currentMeta, admin_note: adminNote ?? "" },
      });
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, error: "Invalid action." }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Update failed." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Server key missing." }, { status: 500 });
  }
  const userId = request.nextUrl.searchParams.get("userId");
  if (!userId) {
    return NextResponse.json({ success: false, error: "userId is required." }, { status: 400 });
  }
  const { error } = await supabase.auth.admin.deleteUser(userId);
  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
