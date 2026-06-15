import { NextRequest, NextResponse } from 'next/server';

// IMSS API - Social Security Verification
// In production, this would connect to the actual IMSS service with proper authorization

interface IMSSResponse {
  success: boolean;
  data: {
    nss: string;
    vigencia: string;
    info_disponible: boolean;
    empleado_en: string[];
    semanas_cotizadas?: number;
    tipo_pension?: string;
  } | null;
  error?: string;
  meta: {
    source: string;
    response_time_ms: number;
    cached: boolean;
    authorization_required: boolean;
  };
}

export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    const body = await request.json();
    const { nss, curp } = body;

    if (!nss && !curp) {
      return NextResponse.json({
        success: false,
        data: null,
        error: 'NSS o CURP es requerido',
        meta: { source: 'IMSS', response_time_ms: Date.now() - startTime, cached: false, authorization_required: true },
      } as IMSSResponse, { status: 400 });
    }

    // Simulate API response time
    await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 800));

    const hasInfo = Math.random() > 0.15;
    const nssValue = nss || '39015853157';

    return NextResponse.json({
      success: true,
      data: {
        nss: nssValue,
        vigencia: hasInfo ? '2005-01-15 a presente' : 'Sin vigencia registrada',
        info_disponible: hasInfo,
        empleado_en: hasInfo ? ['TechCorp Solutions S.A. de C.V.'] : [],
        semanas_cotizadas: hasInfo ? 487 : undefined,
        tipo_pension: undefined,
      },
      meta: {
        source: 'IMSS - Instituto Mexicano del Seguro Social',
        response_time_ms: Date.now() - startTime,
        cached: false,
        authorization_required: true,
      },
    } as IMSSResponse, { status: 200 });

  } catch (error) {
    return NextResponse.json({
      success: false,
      data: null,
      error: 'Error interno del servidor IMSS',
      meta: { source: 'IMSS', response_time_ms: Date.now() - startTime, cached: false, authorization_required: true },
    } as IMSSResponse, { status: 500 });
  }
}
