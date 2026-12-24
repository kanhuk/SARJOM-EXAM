import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/^[\uFEFF\s]+|[\s]+$/g, '');
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && key ? createClient(url, key) : null;
}
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const ids = Array.isArray(body?.ids) ? Array.from(new Set(body.ids.map((x: unknown) => String(x).trim()).filter(Boolean))).slice(0, 100) : [];
    if (!ids.length) return NextResponse.json({ success: true, records: [] });
    const supabase = getSupabase();
    if (!supabase) return NextResponse.json({ success: true, records: [] });
    const { data, error } = await supabase.from('content').select('id,title,metadata').eq('content_type', 'pyq').eq('status', 'published').in('id', ids);
    if (error) return NextResponse.json({ success: false, error: error.message, records: [] }, { status: 500 });
    return NextResponse.json({ success: true, records: data || [] });
  } catch {
    return NextResponse.json({ success: false, records: [] }, { status: 500 });
  }
}
