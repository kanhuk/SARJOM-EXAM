"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [status, setStatus] = useState("Completing sign in...");

  useEffect(() => {
    let active = true;

    async function completeAuth() {
      try {
        const url = new URL(window.location.href);
        const code = url.searchParams.get("code");
        const next = url.searchParams.get("next") || "/dashboard";
        const errDesc = url.searchParams.get("error_description") || url.searchParams.get("error");

        if (errDesc) {
          throw new Error(decodeURIComponent(errDesc.replace(/\+/g, " ")));
        }

        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
        }

        const { data, error: sessionErr } = await supabase.auth.getSession();
        if (sessionErr) throw sessionErr;

        if (!data.session?.access_token) {
          // Wait briefly for hash fragment auto-detection if implicit flow was used
          await new Promise((r) => setTimeout(r, 600));
        }

        const { data: retry } = await supabase.auth.getSession();
        if (!retry.session?.access_token) {
          throw new Error("Session could not be established. Please try signing in again.");
        }

        // Check if this user is an admin; if not (403), proceed as regular student user
        const adminRes = await fetch("/api/admin/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ accessToken: retry.session.access_token }),
          cache: "no-store",
        });

        if (!active) return;
        if (adminRes.ok) {
          router.replace("/admin");
        } else if (adminRes.status === 403) {
          router.replace(next.startsWith("/") && next !== "/" ? next : "/dashboard");
        } else {
          const errJson = await adminRes.json().catch(() => null);
          throw new Error(errJson?.error || `Admin verification failed (${adminRes.status})`);
        }
        router.refresh();
      } catch (e) {
        if (!active) return;
        setStatus(e instanceof Error ? e.message : "Authentication failed.");
        setTimeout(() => {
          if (active) router.replace("/login");
        }, 1800);
      }
    }

    void completeAuth();
    return () => {
      active = false;
    };
  }, [router]);

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
        <p className="mt-4 text-sm font-semibold text-slate-800">{status}</p>
      </div>
    </main>
  );
}