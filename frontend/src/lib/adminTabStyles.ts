export type AdminTabTone = "primary" | "create" | "warn" | "tool" | "sync" | "danger";

export const ADMIN_TAB_INACTIVE =
  "border border-[#dce8dd] bg-white text-slate-700 hover:bg-[#f0f7f1] hover:text-[#176b3c]";

export const ADMIN_TAB_ACTIVE: Record<AdminTabTone, string> = {
  primary: "bg-[#176b3c] text-white shadow-xs",
  create: "bg-teal-700 text-white shadow-xs",
  warn: "bg-amber-600 text-white shadow-xs",
  tool: "bg-indigo-700 text-white shadow-xs",
  sync: "bg-sky-700 text-white shadow-xs",
  danger: "border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100",
};

export function adminTabClass(active: boolean, tone: AdminTabTone = "primary"): string {
  return `rounded-xl px-4 py-2 text-xs font-bold transition ${active ? ADMIN_TAB_ACTIVE[tone] : ADMIN_TAB_INACTIVE}`;
}
