import { NextRequest, NextResponse } from 'next/server';
import { providers } from '@/config/providers';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email } = body;

  if (!email) {
    return NextResponse.json(
      { success: false, data: null, error: 'Email requerido', meta: { provider: 'email-intel', source: 'Email Intelligence', response_time_ms: 0, cached: false, simulated: false } },
      { status: 400 },
    );
  }

  const [breaches, verification] = await Promise.all([
    providers.hibp.checkBreaches(email),
    providers.hunter.verifyEmail(email),
  ]);

  return NextResponse.json({
    success: breaches.success && verification.success,
    data: {
      email,
      breaches: breaches.data,
      verification: verification.data,
    },
    meta: {
      provider: 'email-intel',
      source: 'Email Intelligence (HIBP + Hunter)',
      response_time_ms: Math.max(breaches.meta.response_time_ms, verification.meta.response_time_ms),
      cached: false,
      simulated: breaches.meta.simulated || verification.meta.simulated,
    },
  });
}
