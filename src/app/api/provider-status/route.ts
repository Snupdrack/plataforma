import { NextResponse } from 'next/server';
import { getProviderStatus } from '@/config/providers';

export async function GET() {
  const status = getProviderStatus();

  const configured = Object.values(status).filter(s => s.configured).length;
  const total = Object.keys(status).length;

  return NextResponse.json({
    success: true,
    data: {
      providers: status,
      summary: {
        total,
        configured,
        unconfigured: total - configured,
        configuration_rate: Math.round((configured / total) * 100),
      },
    },
    meta: {
      provider: 'system',
      source: 'Provider Status Registry',
      response_time_ms: 0,
      cached: false,
      simulated: false,
    },
  });
}
