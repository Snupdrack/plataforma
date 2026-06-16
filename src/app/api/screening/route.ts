import { NextRequest, NextResponse } from 'next/server';
import { providers } from '@/config/providers';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { nombre, curp, type, rfc } = body;

  if (!nombre && !curp && !rfc) {
    return NextResponse.json(
      { success: false, data: null, error: 'Nombre, CURP o RFC requerido', meta: { provider: 'screening', source: 'Compliance Screening', response_time_ms: 0, cached: false, simulated: false } },
      { status: 400 },
    );
  }

  if (type === 'mexico') {
    // Mexico-specific compliance: SAT 69-B + DOF + SCJN
    const [sat69b, dof, scjn] = await Promise.all([
      providers.mexicoCompliance.screenSAT69B(rfc || curp || ''),
      providers.mexicoCompliance.screenDOF(nombre || ''),
      providers.mexicoCompliance.screenSCJN(nombre || ''),
    ]);

    return NextResponse.json({
      success: sat69b.success || dof.success || scjn.success,
      data: {
        type: 'mexico',
        sat69b: sat69b.data,
        dof: dof.data,
        scjn: scjn.data,
      },
      meta: {
        provider: 'screening',
        source: 'Mexico Compliance Screening',
        response_time_ms: Math.max(
          sat69b.meta.response_time_ms,
          dof.meta.response_time_ms,
          scjn.meta.response_time_ms,
        ),
        cached: false,
        simulated: sat69b.meta.simulated || dof.meta.simulated || scjn.meta.simulated,
      },
    });
  }

  // Default: global screening via OpenSanctions
  const result = await providers.openSanctions.screenPerson(nombre || '', curp);
  return NextResponse.json({
    ...result,
    data: {
      type: 'global',
      ...result.data,
    },
  });
}
