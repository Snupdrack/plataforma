import { NextRequest, NextResponse } from 'next/server';

// SAT API - RFC Validation
// In production, this would connect to the actual SAT service
// Currently returns structured mock data with API-like response format

interface SATResponse {
  success: boolean;
  data: {
    rfc: string;
    tipo: 'fisica' | 'moral';
    homoclave: string;
    situacion_fiscal: string;
    sat_activo: boolean;
    regimen_fiscal: string;
    fecha_alta?: string;
    obligaciones_fiscales?: string[];
  } | null;
  error?: string;
  meta: {
    source: string;
    response_time_ms: number;
    cached: boolean;
  };
}

function validateRFCFormat(rfc: string): { valid: boolean; tipo: 'fisica' | 'moral' } {
  const rfcFisica = /^[A-Z]{4}[0-9]{6}[A-Z0-9]{3}$/;
  const rfcMoral = /^[A-Z]{3}[0-9]{6}[A-Z0-9]{3}$/;
  
  if (rfcFisica.test(rfc)) return { valid: true, tipo: 'fisica' };
  if (rfcMoral.test(rfc)) return { valid: true, tipo: 'moral' };
  return { valid: false, tipo: 'fisica' };
}

const regimenesFiscales = [
  'Sueldos y Salarios e Ingresos Asimilados a Salarios',
  'Régimen de las Personas Físicas con Actividad Empresarial y Profesional',
  'Régimen de Incorporación Fiscal',
  'Régimen Simplificado de Confianza',
  'Arrendamiento',
];

export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    const body = await request.json();
    const { rfc } = body;

    if (!rfc) {
      return NextResponse.json({
        success: false,
        data: null,
        error: 'RFC es requerido',
        meta: { source: 'SAT', response_time_ms: Date.now() - startTime, cached: false },
      } as SATResponse, { status: 400 });
    }

    const rfcUpper = rfc.toUpperCase().trim();
    const validation = validateRFCFormat(rfcUpper);

    if (!validation.valid) {
      return NextResponse.json({
        success: false,
        data: {
          rfc: rfcUpper,
          tipo: 'fisica',
          homoclave: '',
          situacion_fiscal: 'Formato invalido',
          sat_activo: false,
          regimen_fiscal: '',
        },
        error: 'Formato de RFC invalido',
        meta: { source: 'SAT', response_time_ms: Date.now() - startTime, cached: false },
      } as SATResponse, { status: 200 });
    }

    // Simulate API response time
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 700));

    const homoclave = rfcUpper.substring(rfcUpper.length - 3);
    const isActive = Math.random() > 0.1; // 90% chance active for demo

    return NextResponse.json({
      success: true,
      data: {
        rfc: rfcUpper,
        tipo: validation.tipo,
        homoclave,
        situacion_fiscal: isActive ? 'Activo' : 'Inactivo',
        sat_activo: isActive,
        regimen_fiscal: isActive ? regimenesFiscales[Math.floor(Math.random() * regimenesFiscales.length)] : 'No aplicable',
        fecha_alta: isActive ? '2015-03-20' : undefined,
        obligaciones_fiscales: isActive ? ['Declaración Anual', 'Pagos Provisionales'] : [],
      },
      meta: {
        source: 'SAT - Servicio de Administracion Tributaria',
        response_time_ms: Date.now() - startTime,
        cached: false,
      },
    } as SATResponse, { status: 200 });

  } catch (error) {
    return NextResponse.json({
      success: false,
      data: null,
      error: 'Error interno del servidor SAT',
      meta: { source: 'SAT', response_time_ms: Date.now() - startTime, cached: false },
    } as SATResponse, { status: 500 });
  }
}
