import { createClient } from "@supabase/supabase-js";
import nextDynamic from "next/dynamic";
import { cookies } from "next/headers";
import { isValidAdminSession } from "@/lib/admin-session";
const PyqPageView = nextDynamic(() => import("@/components/PyqPageView"), { loading: () => <SarjomBrandLoader /> });

export const dynamic = "force-dynamic";

function SarjomBrandLoader() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[radial-gradient(circle_at_top,#e8f5ec_0%,#f6faf7_52%,#eef5f0_100%)] px-4 py-12">
      <div className="flex w-full max-w-sm flex-col items-center gap-4 rounded-3xl border border-[#d6e7db] bg-white/95 px-8 py-10 text-center shadow-[0_18px_50px_-18px_rgba(23,107,60,0.28)]">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#dce8dd] bg-[#f4fbf6] shadow-sm">
          <img
            src="/logo-rounded.png"
            alt="Sarjom Exam"
            className="h-11 w-11 animate-pulse rounded-xl object-contain"
          />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-black tracking-[0.18em] text-[#176b3c]">SARJOM EXAM</p>
          <p className="text-xs font-medium text-slate-500">Preparing exam workspace...</p>
        </div>
        <div className="h-1.5 w-36 overflow-hidden rounded-full bg-[#e6f1e9]">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-[#176b3c]" />
        </div>
      </div>
    </div>
  );
}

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
      <SarjomBrandLoader />
    );
  }
  const initialRecords = await getInitialPyqs();
  return <PyqPageView initialRecords={initialRecords} />;
}