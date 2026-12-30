import { createClient } from "@supabase/supabase-js";
import nextDynamic from "next/dynamic";
import { cookies } from "next/headers";
import { isValidAdminSession } from "@/lib/admin-session";
const PyqPageView = nextDynamic(() => import("@/components/PyqPageView"), { loading: () => <div className="flex min-h-[65vh] flex-col items-center justify-center gap-3 bg-[#f8fbf8] p-6 text-center"><img src="/logo-rounded.png" alt="Sarjom Exam" className="h-12 w-12 animate-pulse rounded-xl object-contain" /><p className="text-xs font-extrabold tracking-wide text-[#176b3c]">SARJOM EXAM</p></div> });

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
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.getAll().map((c) => `${c.name}=${c.value}`).join("; ");
  const isAdmin = Boolean(cookieHeader && await isValidAdminSession({ headers: new Headers({ cookie: cookieHeader }) } as never));
  if (!isAdmin) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center gap-3 bg-[#f8fbf8] p-6 text-center">
        <img src="/logo-rounded.png" alt="Sarjom Exam" className="h-12 w-12 animate-pulse rounded-xl object-contain" />
        <p className="text-xs font-extrabold tracking-wide text-[#176b3c]">SARJOM EXAM</p>
      </div>
    );
  }
  const initialRecords = await getInitialPyqs();
  return <PyqPageView initialRecords={initialRecords} />;
}