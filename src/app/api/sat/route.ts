import { NextRequest, NextResponse } from 'next/server';
import { providers } from '@/config/providers';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { rfc } = body;

  if (!rfc) {
    return NextResponse.json(
      { success: false, data: null, error: 'RFC requerido', meta: { provider: 'mexico-kyc', source: 'SAT', response_time_ms: 0, cached: false, simulated: false } },
      { status: 400 },
    );
  }

  const result = await providers.mexicoKyc.validateRFC(rfc);
  return NextResponse.json(result, { status: result.success ? 200 : 500 });
}
