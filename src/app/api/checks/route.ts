import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const checkSchema = z.object({
  title: z.string().min(5), claim: z.string().min(10), category: z.string().min(1),
  content: z.string().min(50), sources: z.array(z.object({ title: z.string(), url: z.string() })).min(1),
});

const checks: Record<string, z.infer<typeof checkSchema> & { id: string; verdict: string; date: string }> = {};

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const category = sp.get('category'), verdict = sp.get('verdict'), query = sp.get('q');
  const page = parseInt(sp.get('page') || '1'), limit = parseInt(sp.get('limit') || '10');
  let results = Object.values(checks);
  if (category) results = results.filter(c => c.category === category);
  if (verdict) results = results.filter(c => c.verdict === verdict);
  if (query) { const q = query.toLowerCase(); results = results.filter(c => c.title.toLowerCase().includes(q) || c.claim.toLowerCase().includes(q)); }
  const total = results.length, start = (page - 1) * limit;
  return NextResponse.json({ data: results.slice(start, start + limit), pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = checkSchema.parse(body);
    const id = `check_${Date.now()}`;
    checks[id] = { ...data, id, verdict: 'unverified', date: new Date().toISOString().split('T')[0] };
    return NextResponse.json({ success: true, data: checks[id] }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    return NextResponse.json({ error: '创建失败' }, { status: 500 });
  }
}