import { NextRequest, NextResponse } from 'next/server';
import { providers } from '@/config/providers';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { nss, curp } = body;

  if (!nss && !curp) {
    return NextResponse.json(
      { success: false, data: null, error: 'NSS o CURP requerido', meta: { provider: 'mexico-kyc', source: 'IMSS', response_time_ms: 0, cached: false, simulated: false } },
      { status: 400 },
    );
  }

  const result = await providers.mexicoKyc.verifyIMSS(nss || '', curp);
  return NextResponse.json(result, { status: result.success ? 200 : 500 });
}
