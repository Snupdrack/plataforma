import { NextRequest, NextResponse } from 'next/server';

// RND API - Registro Nacional de Detenciones
// In production, this would connect to the actual RND service

interface RNDResponse {
  success: boolean;
  data: {
    registro: boolean;
    detenciones: {
      fecha_detencion: string;
      autoridad_responsable: string;
      ubicacion: string;
      delito?: string;
      situacion?: string;
    }[];
    total_registros: number;
  } | null;
  error?: string;
  meta: {
    source: string;
    response_time_ms: number;
    cached: boolean;
  };
}

export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    const body = await request.json();
    const { nombre, curp } = body;

    if (!nombre && !curp) {
      return NextResponse.json({
        success: false,
        data: null,
        error: 'Nombre o CURP es requerido',
        meta: { source: 'RND', response_time_ms: Date.now() - startTime, cached: false },
      } as RNDResponse, { status: 400 });
    }

    // Simulate API response time
    await new Promise(resolve => setTimeout(resolve, 700 + Math.random() * 900));

    // Most people will have no records - simulate 95% clean
    const hasRecords = Math.random() < 0.05;

    return NextResponse.json({
      success: true,
      data: {
        registro: hasRecords,
        detenciones: hasRecords ? [{
          fecha_detencion: '2020-05-15',
          autoridad_responsable: 'PGJ CDMX',
          ubicacion: 'Ciudad de Mexico',
          delito: 'Robo a mano armada',
          situacion: 'Cerrado',
        }] : [],
        total_registros: hasRecords ? 1 : 0,
      },
      meta: {
        source: 'RND - Registro Nacional de Detenciones',
        response_time_ms: Date.now() - startTime,
        cached: false,
      },
    } as RNDResponse, { status: 200 });

  } catch (error) {
    return NextResponse.json({
      success: false,
      data: null,
      error: 'Error interno del servidor RND',
      meta: { source: 'RND', response_time_ms: Date.now() - startTime, cached: false },
    } as RNDResponse, { status: 500 });
  }
}
