import { createClient } from "@supabase/supabase-js";
import nextDynamic from "next/dynamic";
const PyqPageView = nextDynamic(() => import("@/components/PyqPageView"), { loading: () => <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-text-secondary">Loading PYQ explorer…</div> });

export const dynamic = "force-dynamic";

async function getInitialPyqs() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";
  if (!url || !key) return [];

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const rows: Array<{ id: string; title: string | null; metadata: Record<string, unknown> | null }> = [];

  for (let from = 0; from < 20000; from += 1000) {
    const { data, error } = await supabase
      .from("content")
      .select("id,title,metadata")
      .eq("content_type", "pyq")
      .order("id", { ascending: true })
      .range(from, from + 999);
    if (error || !Array.isArray(data) || data.length === 0) break;
    rows.push(...data);
    if (data.length < 1000) break;
  }
  return rows;
}

export default async function PyqPage() {
  const initialRecords = await getInitialPyqs();
  return <PyqPageView initialRecords={initialRecords} />;
}