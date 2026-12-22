"use client";

import { supabase } from "@/lib/supabase";
import { getAuthRedirectUrl } from "@/lib/siteUrl";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

type Mode = "login" | "signup";

export default function AuthModal() {
  const router = useRouter();

  const [mode, setMode] = useState<Mode>("login");
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const requested = (event as CustomEvent<Mode>).detail;
      setMode(requested === "signup" ? "signup" : "login");
      setError("");
      setMessage("");
      setOpen(true);
    };
    window.addEventListener("sarjom:auth-modal", handleOpen);
    return () => window.removeEventListener("sarjom:auth-modal", handleOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !busy) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, busy]);

  function switchMode(next: Mode) {
    if (busy) return;
    setMode(next);
    setError("");
    setMessage("");
  }

  async function continueWithGoogle() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const redirectTo = getAuthRedirectUrl("/dashboard");
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo, queryParams: { prompt: "select_account" } },
      });
      if (oauthError) throw oauthError;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Google sign in could not be started.");
      setBusy(false);
    }
  }

  async function handleForgotPassword() {
    if (busy) return;
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Enter your email address above first to receive a password reset link.");
      return;
    }
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(trimmedEmail, {
        redirectTo: `${window.location.origin}/auth/callback?next=/`,
      });
      if (resetError) throw resetError;
      setMessage("Password reset link sent to your email address.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not send password reset email.");
    } finally {
      setBusy(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setMessage("");

    try {
      if (mode === "signup") {
        if (fullName.trim().length < 2) throw new Error("Please enter your full name.");
        if (password.length < 8) throw new Error("Use a password with at least 8 characters.");
        if (password !== confirmPassword) throw new Error("Passwords do not match.");
        if (!termsAccepted) throw new Error("Please accept the Terms of Service and Privacy Policy.");

        const { data, error: signupError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              mobile: mobile.trim() || null,
            },
          },
        });
        if (signupError) throw signupError;

        if (data.session) {
          setMessage("Account created successfully.");
          setOpen(false);
          router.replace("/dashboard");
          router.refresh();
        } else {
          setMessage("Registration submitted. Please check your email to confirm your account if required.");
          setPassword("");
          setConfirmPassword("");
        }
        return;
      }

      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (authError) throw authError;
      if (!data.session?.access_token) throw new Error("No session returned. Please confirm your email if required.");

      const adminResponse = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session.access_token}` },
        credentials: "same-origin",
        body: JSON.stringify({ accessToken: data.session.access_token }),
        cache: "no-store",
      });

      if (adminResponse.ok) {
        setOpen(false);
        router.replace("/admin");
        router.refresh();
        return;
      }

      if (adminResponse.status !== 403) {
        const result = await adminResponse.json().catch(() => null);
        throw new Error(result?.error || "Could not verify your account. Please try again.");
      }

      setOpen(false);
      router.replace("/dashboard");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Authentication failed. Please check your details.");
    } finally {
      setBusy(false);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-900/35 px-4 py-8 backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !busy) setOpen(false);
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="sarjom-auth-title"
        className="relative my-auto max-h-[92vh] w-full max-w-[440px] overflow-y-auto rounded-[24px] border border-emerald-900/10 bg-gradient-to-b from-emerald-50/75 via-white to-white p-7 text-slate-900 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.18)] sm:px-9 sm:py-8"
      >
        <button
          type="button"
          aria-label="Close authentication dialog"
          disabled={busy}
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-lg text-slate-400 transition hover:bg-emerald-950/5 hover:text-slate-700 disabled:opacity-50"
        >
          ×
        </button>

        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0f8a5f]">SARJOM EXAM</p>
        <h2 id="sarjom-auth-title" className="mt-1.5 text-[30px] font-extrabold leading-[1.15] tracking-[-0.025em] text-slate-950">
          {mode === "login" ? "Welcome back" : "Create your free account"}
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-slate-500">
          {mode === "login"
            ? "Sign in to continue your exam preparation."
            : "Create a candidate account to start preparing."}
        </p>

        <button
          type="button"
          onClick={continueWithGoogle}
          disabled={busy}
          className="mt-6 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-200/90 bg-surface px-4 text-[14px] font-bold text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:border-slate-300 hover:bg-slate-50/70 disabled:opacity-60"
        >
          <svg viewBox="0 0 48 48" aria-hidden="true" className="h-[18px] w-[18px] shrink-0">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" transform="translate(0 4)" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.9 46.98 31.7 46.98 24.55Z" />
            <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.2A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z" transform="translate(0 0)" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.88 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="my-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
          <span className="h-px flex-1 bg-slate-200/80" />
          <span>{mode === "login" ? "OR WITH EMAIL" : "OR REGISTER WITH EMAIL"}</span>
          <span className="h-px flex-1 bg-slate-200/80" />
        </div>

        <form onSubmit={submit} className="space-y-4">
          {mode === "signup" && (
            <>
              <div>
                <label htmlFor="auth-full-name" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600">
                  FULL NAME
                </label>
                <div className="flex h-12 items-center gap-2.5 rounded-xl border border-slate-200/90 bg-surface px-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] transition focus-within:border-[#0f8a5f] focus-within:ring-4 focus-within:ring-[#0f8a5f]/10">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.118a7.5 7.5 0 0 1 15 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.5-1.632Z" />
                  </svg>
                  <input
                    id="auth-full-name"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full name"
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="auth-mobile" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600">
                  MOBILE NUMBER (OPTIONAL)
                </label>
                <div className="flex h-12 items-center gap-2.5 rounded-xl border border-slate-200/90 bg-surface px-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] transition focus-within:border-[#0f8a5f] focus-within:ring-4 focus-within:ring-[#0f8a5f]/10">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                  <input
                    id="auth-mobile"
                    type="tel"
                    autoComplete="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="Mobile number (optional)"
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label htmlFor="auth-email" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600">
              EMAIL
            </label>
            <div className="flex h-12 items-center gap-2.5 rounded-xl border border-slate-200/90 bg-surface px-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] transition focus-within:border-[#0f8a5f] focus-within:ring-4 focus-within:ring-[#0f8a5f]/10">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="auth-password" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600">
                PASSWORD
              </label>
              {mode === "login" && (
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={busy}
                  className="text-xs font-semibold text-[#0f8a5f] hover:text-[#0b6e4b] hover:underline"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="flex h-12 items-center gap-2.5 rounded-xl border border-slate-200/90 bg-surface px-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] transition focus-within:border-[#0f8a5f] focus-within:ring-4 focus-within:ring-[#0f8a5f]/10">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
              </svg>
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                minLength={mode === "signup" ? 8 : undefined}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "signup" ? "Password (at least 8 characters)" : "Enter your password"}
                className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="text-slate-400 transition hover:text-slate-700"
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {mode === "signup" && (
            <>
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="auth-confirm-password" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600">
                    CONFIRM PASSWORD
                  </label>
                </div>
                <div className="flex h-12 items-center gap-2.5 rounded-xl border border-slate-200/90 bg-surface px-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.02)] transition focus-within:border-[#0f8a5f] focus-within:ring-4 focus-within:ring-[#0f8a5f]/10">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                  </svg>
                  <input
                    id="auth-confirm-password"
                    type={showConfirm ? "text" : "password"}
                    autoComplete="new-password"
                    minLength={8}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm password"
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? "Hide confirmation password" : "Show confirmation password"}
                    className="text-slate-400 transition hover:text-slate-700"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    </svg>
                  </button>
                </div>
              </div>

              <label className="flex items-start gap-2.5 pt-0.5 text-xs leading-5 text-slate-600">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#0f8a5f]"
                />
                <span>
                  I agree to the{" "}
                  <a href="/terms" className="font-semibold text-[#0f8a5f] hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="/privacy" className="font-semibold text-[#0f8a5f] hover:underline">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>
            </>
          )}

          {error && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50/90 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </p>
          )}
          {message && (
            <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50/90 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0f8a5f] to-[#0a7a52] px-5 text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(15,138,95,0.55)] transition hover:brightness-105 active:scale-[0.99] disabled:cursor-wait disabled:opacity-60"
          >
            <span>{busy ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}</span>
            {!busy && <span aria-hidden="true">→</span>}
          </button>
        </form>

        <p className="mt-6 text-center text-[13px] text-slate-500">
          {mode === "login" ? "New to SARJOM? " : "Already registered? "}
          <button
            type="button"
            onClick={() => switchMode(mode === "login" ? "signup" : "login")}
            disabled={busy}
            className="font-bold text-[#0f8a5f] hover:underline"
          >
            {mode === "login" ? "Create an account" : "Sign in"}
          </button>
        </p>
      </section>
    </div>
  );
}