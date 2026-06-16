import { env } from '@/config/env';
import { BaseProvider, ProviderConfig, ProviderResponse, createSimulatedResponse } from './base';
import { mockInvestigationReport } from '@/lib/mock-data';
import type { InvestigationReport } from '@/lib/types';

// ============ CONFIG ============
interface OpenAIConfig extends ProviderConfig {
  apiKey: string;
  model: string;
}

// ============ INVESTIGATION DATA INPUT ============
interface InvestigationData {
  curp_validation?: {
    valid: boolean;
    nombre?: string;
    renapo_match?: boolean;
  };
  rfc_validation?: {
    valid: boolean;
    sat_activo?: boolean;
  };
  screening_results?: Array<{
    fuente: string;
    match: boolean;
  }>;
  digital_presence?: {
    presence_score?: number;
    social_profiles?: number;
  };
  risk_assessment?: {
    trust_score?: number;
    risk_score?: number;
  };
  [key: string]: unknown;
}

// ============ PROVIDER ============
export class OpenAIProvider extends BaseProvider<OpenAIConfig> {
  constructor() {
    const apiKey = env.ai.apiKey;
    super({
      name: 'AI Investigation Engine',
      provider: env.ai.provider || 'openai',
      baseUrl: 'https://api.openai.com/v1',
      apiKey,
      model: env.ai.model || 'gpt-4o-mini',
      isConfigured: !!apiKey,
    });
  }

  protected async simulate<T>(endpoint: string, startTime: number): Promise<ProviderResponse<T>> {
    return createSimulatedResponse(
      mockInvestigationReport as unknown as T,
      this.config.provider,
      'OpenAI',
      startTime,
      800 // slightly longer delay to simulate AI generation
    );
  }

  // ---- Generate Investigation Report ----
  async generateInvestigation(
    subject: string,
    data: InvestigationData
  ): Promise<ProviderResponse<InvestigationReport>> {
    const startTime = Date.now();
    if (!this.config.isConfigured) {
      return this.simulate<InvestigationReport>('chat/completions', startTime);
    }

    try {
      const systemPrompt = `Eres un analista de inteligencia de identidad del SynkData Platform. 
Tu trabajo es generar informes de investigación de identidad en español, analizando los datos proporcionados de verificación de identidad, compliance, presencia digital y evaluación de riesgo.

Genera un informe estructurado con los siguientes campos:
- nivel_confianza: Alto / Medio / Bajo
- curp_valida: boolean
- rfc_valido: boolean  
- sanciones: boolean (true si algún screening dio match)
- presencia_digital: boolean
- nivel_riesgo: Bajo / Medio / Alto / Critico
- recomendacion: APROBAR / REVISAR / RECHAZAR
- resumen: párrafo detallado del análisis

Responde SOLO con JSON válido, sin texto adicional.`;

      const userPrompt = `Sujeto de investigación: ${subject}

Datos recopilados:
${JSON.stringify(data, null, 2)}

Genera el informe de investigación.`;

      const response = await this.makeRequest<{
        id: string;
        choices: Array<{
          message: {
            content: string;
          };
          finish_reason: string;
        }>;
        usage: {
          prompt_tokens: number;
          completion_tokens: number;
          total_tokens: number;
        };
      }>(
        `${this.config.baseUrl}/chat/completions`,
        {
          method: 'POST',
          body: JSON.stringify({
            model: this.config.model,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt },
            ],
            temperature: 0.3,
            max_tokens: 1000,
            response_format: { type: 'json_object' },
          }),
          headers: {
            'Authorization': `Bearer ${this.config.apiKey}`,
          },
        }
      );

      if (!response.success || !response.data) {
        return createSimulatedResponse(
          { ...mockInvestigationReport, subject },
          this.config.provider,
          'OpenAI',
          startTime
        );
      }

      const content = response.data.choices?.[0]?.message?.content;
      if (!content) {
        return createSimulatedResponse(
          { ...mockInvestigationReport, subject },
          this.config.provider,
          'OpenAI',
          startTime
        );
      }

      // Parse the AI response
      let parsed: Partial<InvestigationReport>;
      try {
        parsed = JSON.parse(content);
      } catch {
        return createSimulatedResponse(
          { ...mockInvestigationReport, subject },
          this.config.provider,
          'OpenAI',
          startTime
        );
      }

      const report: InvestigationReport = {
        subject,
        fecha: new Date().toISOString().split('T')[0],
        nivel_confianza: parsed.nivel_confianza || 'Medio',
        curp_valida: parsed.curp_valida ?? data.curp_validation?.valid ?? false,
        rfc_valido: parsed.rfc_valido ?? data.rfc_validation?.valid ?? false,
        sanciones: parsed.sanciones ?? (data.screening_results?.some((s) => s.match) ?? false),
        presencia_digital: parsed.presencia_digital ?? (data.digital_presence?.presence_score !== undefined && data.digital_presence.presence_score > 0),
        nivel_riesgo: parsed.nivel_riesgo || 'Medio',
        recomendacion: parsed.recomendacion || 'REVISAR',
        resumen: parsed.resumen || 'Informe generado por AI. Sin resumen disponible.',
      };

      return {
        success: true,
        data: report,
        meta: response.meta,
      };
    } catch {
      return createSimulatedResponse(
        { ...mockInvestigationReport, subject },
        this.config.provider,
        'OpenAI',
        startTime
      );
    }
  }
}
