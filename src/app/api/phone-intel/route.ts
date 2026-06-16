import { NextRequest, NextResponse } from 'next/server';
import { providers } from '@/config/providers';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { phone } = body;

  if (!phone) {
    return NextResponse.json(
      { success: false, data: null, error: 'Número de teléfono requerido', meta: { provider: 'numverify', source: 'Phone Intelligence', response_time_ms: 0, cached: false, simulated: false } },
      { status: 400 },
    );
  }

  const result = await providers.numverify.validatePhone(phone);
  return NextResponse.json(result, { status: result.success ? 200 : 500 });
}
