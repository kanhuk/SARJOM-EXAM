"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-border bg-surface text-text-secondary">
      <div className="flex w-full max-w-none flex-col items-center justify-between gap-4 px-4 py-6 text-xs sm:flex-row md:px-6">
        <p className="text-center sm:text-left">
          © 2026 SARJOM EXAM. All rights reserved.
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-4" aria-label="Footer navigation">
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}