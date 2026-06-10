import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const submissionSchema = z.object({
  type: z.enum(['claim', 'paper']), title: z.string().min(5), description: z.string().min(20),
  sourceUrl: z.string().url().optional().or(z.literal('')),
  contactEmail: z.string().email(), contactName: z.string().min(2),
});

const submissions: Record<string, z.infer<typeof submissionSchema> & { id: string; status: string; createdAt: string }> = {};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = submissionSchema.parse(body);
    const id = `sub_${Date.now()}`;
    submissions[id] = { ...data, id, status: 'pending', createdAt: new Date().toISOString() };
    return NextResponse.json({ success: true, data: { id, status: submissions[id].status, message: '感谢您的提交，我们将尽快处理。' } }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    return NextResponse.json({ error: '提交失败' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id');
  if (id && submissions[id]) return NextResponse.json({ data: submissions[id] });
  return NextResponse.json({ error: '未找到相关提交' }, { status: 404 });
}