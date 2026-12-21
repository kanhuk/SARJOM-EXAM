"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, ChevronDown, LogOut, ShieldCheck, Search } from "lucide-react";
import type { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/exams", label: "Exams" },
  { href: "/updates", label: "Updates" },
  { href: "/syllabus", label: "Syllabus" },
  { href: "/current-affairs", label: "Current Affairs" },
  { href: "/pyq", label: "PYQ" },
  { href: "/mock-test", label: "Mock Test" },
  { href: "/tools", label: "Tools" },
];

function formatCandidateName(user: User | null): string {
  if (!user) return "Candidate";
  const meta = (user.user_metadata || {}) as Record<string, unknown>;
  const saved =
    (typeof meta.full_name === "string" && meta.full_name.trim()) ||
    (typeof meta.name === "string" && meta.name.trim()) ||
    "";
  if (saved) return saved;

  const email = typeof user.email === "string" ? user.email.trim() : "";
  if (email && email.includes("@")) {
    const localPart = email.split("@")[0];
    const base =
      localPart.replace(/[._+0-9-]+/g, " ").trim() ||
      localPart.replace(/[._-]+/g, " ").trim();
    if (base) {
      return base
        .split(/\s+/)
        .filter(Boolean)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
    }
  }
  return "Candidate";
}

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let active = true;

    async function resolveAccount(session: Session | null) {
      if (!session?.user) {
        if (active) {
          setUser(null);
          setIsAdmin(false);
          setChecking(false);
          setMenuOpen(false);
        }
        return;
      }

      if (active) {
        setUser(session.user);
        setChecking(true);
      }

      let admin = false;

      try {
        const response = await fetch("/api/admin/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ accessToken: session.access_token }),
          cache: "no-store",
        });

        admin = response.ok;
      } catch {
        // Keep the authenticated account visible if the admin check is temporarily unavailable.
      }

      if (active) {
        setIsAdmin(admin);
        setChecking(false);
      }
    }

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        void resolveAccount(session);
      }
    );

    void supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) {
        setChecking(false);
        return;
      }
      void resolveAccount(data.session);
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  async function signOut() {
    if (signingOut) return;
    setSigningOut(true);

    await Promise.allSettled([
      supabase.auth.signOut(),
      fetch("/api/admin/session", {
        method: "DELETE",
        credentials: "same-origin",
        cache: "no-store",
      }),
    ]);

    setUser(null);
    setIsAdmin(false);
    setMenuOpen(false);
    setMobileMenuOpen(false);
    router.replace("/");
    router.refresh();
  }

  if (pathname.startsWith("/admin") || pathname.startsWith("/site-editing") || pathname.startsWith("/dashboard")) return null;

  const candidateName = formatCandidateName(user);
  const initials =
    candidateName[0]?.toUpperCase() ||
    user?.email?.[0]?.toUpperCase() ||
    (isAdmin ? "A" : "S");

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={`sticky top-2.5 z-50 mx-auto rounded-2xl border px-2 text-text-primary transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ease-out sm:px-3 ${scrolled ? "w-[calc(100%-1.5rem)] max-w-6xl border-border/70 bg-surface shadow-sm sm:w-[calc(100%-2.5rem)]" : "w-[calc(100%-1.5rem)] max-w-6xl border-border/50 bg-surface shadow-none sm:w-[calc(100%-2.5rem)]"}`}>
      <div className={`mx-auto grid items-center gap-3 transition-all duration-300 ease-out md:px-4 ${scrolled ? "max-w-6xl grid-cols-[auto_1fr_auto] px-3 py-1.5" : "max-w-6xl grid-cols-[auto_1fr_auto] px-3 py-1.5"}`}>
        <div className="flex items-center gap-2 justify-self-start">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-border/70 bg-surface/80 text-text-primary transition hover:border-primary/60 hover:text-primary md:hidden"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <Link href="/" className="group flex items-center gap-2.5 rounded-full pr-1 transition hover:opacity-95">
            <Image
              src="/logo-rounded.png"
              alt="SARJOM EXAM"
              width={64}
              height={64}
              className={`${scrolled ? "h-8 w-8 md:h-9 md:w-9" : "h-9 w-9 md:h-11 md:w-11"} rounded-full object-contain transition-all duration-200 ease-out`}
              priority
            />
            <span className="flex flex-col items-center leading-none">
              <span className={`whitespace-nowrap font-serif font-semibold uppercase tracking-[0.04em] text-text-primary transition-all duration-200 ease-out ${scrolled ? "text-xs md:text-[14px]" : "text-sm md:text-[18px]"}`}>
                SARJOM
              </span>
              <span className={`whitespace-nowrap font-sans font-bold uppercase text-emerald-700 dark:text-emerald-400 transition-all duration-200 ease-out ${scrolled ? "mt-0.5 text-[7px] tracking-[0.28em] md:text-[8px]" : "mt-1 text-[8px] tracking-[0.34em] md:text-[9px]"}`}>
                EXAM
              </span>
            </span>
          </Link>
        </div>

        <nav
          className="hidden items-center justify-center gap-3 md:flex lg:gap-4 xl:gap-5"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => {
            const active = isActiveLink(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap py-1 text-[13px] font-medium tracking-tight transition-colors duration-150 ${
                  active
                    ? "font-semibold text-text-primary"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-text-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("sarjom:open-search"))}
              aria-label="Search exams (Ctrl + K)"
              title="Search exams (Ctrl + K)"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-border bg-surface px-3 text-xs font-bold text-text-secondary transition-colors hover:border-[#176b3c] hover:text-[#176b3c]"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="hidden rounded bg-slate-100 px-1 py-0.5 text-[10px] font-extrabold text-slate-500 dark:bg-slate-800 dark:text-slate-300 xl:inline">
                Ctrl K
              </kbd>
            </button>
            <ThemeToggle />

          {!checking && !user && (
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("sarjom:auth-modal", { detail: "login" }))}
              className="rounded-full bg-gradient-to-r from-[#090d0b] via-[#0d3b27] to-[#0f764b] px-4 py-1.5 text-xs font-semibold text-white shadow-[0_6px_20px_-4px_rgba(15,118,75,0.45)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] sm:px-4"
            >
              Login
            </button>
          )}

          {!checking && user && isAdmin && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                aria-expanded={menuOpen}
                aria-label="Admin account menu"
                className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-surface px-2.5 text-xs font-semibold text-text-primary transition hover:border-primary/60"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 font-mono text-[11px] font-bold text-white dark:bg-white dark:text-slate-950">
                  {initials}
                </span>
                <span className="hidden sm:inline">Admin</span>
                <ChevronDown className="h-3.5 w-3.5 text-text-secondary" />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
                    className="fixed inset-x-3 top-[4.6rem] z-[70] origin-top-right rounded-2xl border border-border bg-surface/95 p-2.5 text-text-primary shadow-[0_20px_50px_-12px_rgba(15,23,42,0.28)] ring-1 ring-black/5 backdrop-blur-xl sm:absolute sm:inset-auto sm:right-0 sm:top-full sm:mt-2.5 sm:w-72 dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75)] dark:ring-white/10"
                  >
                    <div className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-2.5 dark:border-amber-400/20 dark:bg-amber-400/[0.07]">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 text-xs font-black text-white shadow-xs dark:from-amber-400 dark:to-amber-500 dark:text-slate-950">
                        {initials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <p className="truncate text-xs font-extrabold text-text-primary">{candidateName}</p>
                          <span className="shrink-0 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-700 dark:bg-amber-400/15 dark:text-amber-300">
                            Active
                          </span>
                        </div>
                        {user.email && (
                          <p className="mt-0.5 truncate text-[11px] text-text-secondary">{user.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="mt-2 space-y-1">
                      <Link
                        href={isAdmin ? "/admin" : "/dashboard"}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-text-primary transition hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:bg-amber-400/10 dark:hover:text-amber-300"
                      >
                        <span>{isAdmin ? "Admin Dashboard" : "Dashboard"}</span>
                        <span aria-hidden="true" className="text-[11px] text-emerald-600 transition-transform group-hover:translate-x-0.5 dark:text-amber-400">→</span>
                      </Link>

                      <Link
                        href="/dashboard?tab=settings"
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-text-primary transition hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:bg-amber-400/10 dark:hover:text-amber-300"
                      >
                        <span>Settings</span>
                        <span aria-hidden="true" className="text-[11px] text-text-secondary transition-transform group-hover:rotate-45">⚙</span>
                      </Link>
                    </div>

                    <div className="mt-2 space-y-1 border-t border-border pt-2">
                      <button
                        type="button"
                        onClick={signOut}
                        disabled={signingOut}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-text-primary transition hover:bg-background disabled:opacity-50"
                      >
                        <LogOut className="h-3.5 w-3.5 text-text-secondary" />
                        <span>{signingOut ? "Signing out…" : "Sign out"}</span>
                      </button>

                      <Link
                        href="/dashboard?tab=settings"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold text-danger transition hover:bg-danger/10"
                      >
                        <span>Delete account</span>
                        <span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-danger/15 text-[10px] font-black">!</span>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
          {!checking && user && !isAdmin && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                aria-expanded={menuOpen}
                aria-label="Candidate account menu"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text-primary transition hover:border-primary/60"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 font-mono text-[11px] font-bold text-white dark:bg-white dark:text-slate-950">
                  {initials}
                </span>
                <span className="max-w-[140px] truncate">{candidateName}</span>
                <ChevronDown className="h-3.5 w-3.5 text-text-secondary" />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
                    className="fixed inset-x-3 top-[4.6rem] z-[70] origin-top-right rounded-2xl border border-border bg-surface/95 p-2.5 text-text-primary shadow-[0_20px_50px_-12px_rgba(15,23,42,0.28)] ring-1 ring-black/5 backdrop-blur-xl sm:absolute sm:inset-auto sm:right-0 sm:top-full sm:mt-2.5 sm:w-72 dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75)] dark:ring-white/10"
                  >
                    <div className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-2.5 dark:border-amber-400/20 dark:bg-amber-400/[0.07]">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 text-xs font-black text-white shadow-xs dark:from-amber-400 dark:to-amber-500 dark:text-slate-950">
                        {initials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <p className="truncate text-xs font-extrabold text-text-primary">{candidateName}</p>
                          <span className="shrink-0 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-700 dark:bg-amber-400/15 dark:text-amber-300">
                            Active
                          </span>
                        </div>
                        {user.email && (
                          <p className="mt-0.5 truncate text-[11px] text-text-secondary">{user.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="mt-2 space-y-1">
                      <Link
                        href={isAdmin ? "/admin" : "/dashboard"}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-text-primary transition hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:bg-amber-400/10 dark:hover:text-amber-300"
                      >
                        <span>{isAdmin ? "Admin Dashboard" : "Dashboard"}</span>
                        <span aria-hidden="true" className="text-[11px] text-emerald-600 transition-transform group-hover:translate-x-0.5 dark:text-amber-400">→</span>
                      </Link>

                      <Link
                        href="/dashboard?tab=settings"
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-text-primary transition hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:bg-amber-400/10 dark:hover:text-amber-300"
                      >
                        <span>Settings</span>
                        <span aria-hidden="true" className="text-[11px] text-text-secondary transition-transform group-hover:rotate-45">⚙</span>
                      </Link>
                    </div>

                    <div className="mt-2 space-y-1 border-t border-border pt-2">
                      <button
                        type="button"
                        onClick={signOut}
                        disabled={signingOut}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-text-primary transition hover:bg-background disabled:opacity-50"
                      >
                        <LogOut className="h-3.5 w-3.5 text-text-secondary" />
                        <span>{signingOut ? "Signing out…" : "Sign out"}</span>
                      </button>

                      <Link
                        href="/dashboard?tab=settings"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold text-danger transition hover:bg-danger/10"
                      >
                        <span>Delete account</span>
                        <span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-danger/15 text-[10px] font-black">!</span>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            aria-label="Mobile navigation"
            className="overflow-hidden rounded-b-2xl border-t border-border bg-surface/95 px-4 pb-4 pt-3 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = isActiveLink(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-background font-semibold text-text-primary"
                        : "text-text-secondary hover:bg-background/60 hover:text-text-primary"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-text-primary" />}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;