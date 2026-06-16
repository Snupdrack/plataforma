import { NextRequest, NextResponse } from 'next/server';
import { providers } from '@/config/providers';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { curp } = body;

  if (!curp) {
    return NextResponse.json(
      { success: false, data: null, error: 'CURP requerido', meta: { provider: 'mexico-kyc', source: 'RENAPO', response_time_ms: 0, cached: false, simulated: false } },
      { status: 400 },
    );
  }

  const result = await providers.mexicoKyc.validateCURP(curp);
  return NextResponse.json(result, { status: result.success ? 200 : 500 });
}
