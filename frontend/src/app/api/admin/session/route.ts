import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import {
  createAdminSession,
  isValidAdminSession,
  SARJOM_ADMIN_COOKIE
} from "@/lib/admin-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" }
  });
}
function isHttpsRequest(request: NextRequest) {
  return request.headers.get("x-forwarded-proto") === "https" || request.nextUrl.protocol === "https:";
}
function clearAdminCookie(response: NextResponse, secure = false) {
  response.cookies.set(SARJOM_ADMIN_COOKIE, "", {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: 0
  });
  return response;
}

export async function GET(request: NextRequest) {
  return json({ authenticated: isValidAdminSession(request) });
}

export async function POST(request: NextRequest) {
  try {
    const url = (process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, ""));
    const key = (
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      ""
    ).replace(/^[\uFEFF\s]+|[\s]+$/g, "");
    const expectedEmail = process.env.SARJOM_ADMIN_EMAIL?.trim().toLowerCase();

    if (!url || !key || !expectedEmail || !process.env.SARJOM_ADMIN_TOKEN) {
      return json({ success: false, error: "Admin authentication is not configured on the server." }, 500);
    }

    const rawBody = await request.text().catch(() => "");
    let body: { accessToken?: unknown } | null = null;
    try {
      body = rawBody ? JSON.parse(rawBody) : null;
    } catch {
      body = null;
    }
    const authHeader = request.headers.get("authorization") || "";
    const bearerToken = authHeader.toLowerCase().startsWith("bearer ")
      ? authHeader.slice(7).trim()
      : "";
    const accessToken =
      (typeof body?.accessToken === "string" ? body.accessToken.trim() : "") ||
      bearerToken;
    if (!accessToken || accessToken.length > 10000) {
      return clearAdminCookie(json({ success: false, error: "A valid signed-in session is required." }, 401));
    }

    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false }
    });
    const { data, error } = await supabase.auth.getUser(accessToken);

    if (error || !data.user?.email) {
      return clearAdminCookie(json({ success: false, error: error?.message ? `Invalid session: ${error.message}` : "Your sign-in session is invalid or expired." }, 401));
    }

    if (data.user.email.trim().toLowerCase() !== expectedEmail) {
      return clearAdminCookie(json({ success: false, error: "This account is not authorized as an administrator." }, 403));
    }

    const session = createAdminSession();
    const response = json({ success: true });
    response.cookies.set(SARJOM_ADMIN_COOKIE, session.value, {
      httpOnly: true,
      secure: isHttpsRequest(request),
      sameSite: "lax",
      path: "/",
      maxAge: session.maxAge
    });
    return response;
  } catch {
    return json({ success: false, error: "Admin login could not be completed. Check server configuration." }, 500);
  }
}

export async function DELETE(request: NextRequest) {
  const response = json({ success: true });
  response.cookies.set(SARJOM_ADMIN_COOKIE, "", {
    httpOnly: true,
    secure: request.headers.get("x-forwarded-proto") === "https" || request.nextUrl.protocol === "https:",
    sameSite: "lax",
    path: "/",
    maxAge: 0
  });
  return response;
}