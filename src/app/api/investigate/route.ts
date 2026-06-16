import { NextRequest, NextResponse } from 'next/server';
import { providers } from '@/config/providers';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { subject, data } = body;

  if (!subject) {
    return NextResponse.json(
      { success: false, data: null, error: 'Sujeto de investigación requerido', meta: { provider: 'openai', source: 'AI Investigation', response_time_ms: 0, cached: false, simulated: false } },
      { status: 400 },
    );
  }

  const result = await providers.openai.generateInvestigation(subject, data || {});
  return NextResponse.json(result, { status: result.success ? 200 : 500 });
}
