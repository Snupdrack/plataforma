import { BaseProvider, ProviderConfig, ProviderResponse, createSimulatedResponse } from './base';
import { env } from '@/config/env';

interface OpenSanctionsConfig extends ProviderConfig {
  apiKey: string;
  baseUrl: string;
}

interface ScreenPersonData {
  matches: {
    id: string;
    caption: string;
    schema: string;
    countries: string[];
    datasets: string[];
    match_score: number;
    details?: Record<string, unknown>;
  }[];
  total_matches: number;
  query: {
    nombre: string;
    curp?: string;
  };
}

export class OpenSanctionsProvider extends BaseProvider<OpenSanctionsConfig> {
  constructor() {
    super({
      name: 'OpenSanctions',
      provider: 'open-sanctions',
      baseUrl: env.compliance.openSanctions.baseUrl,
      apiKey: env.compliance.openSanctions.apiKey,
      isConfigured: env.compliance.openSanctions.isConfigured(),
    });
  }

  async screenPerson(nombre: string, curp?: string): Promise<ProviderResponse<ScreenPersonData>> {
    const startTime = Date.now();

    if (this.config.isConfigured) {
      return this.makeRequest<ScreenPersonData>(
        `${this.config.baseUrl}/api/3/search`,
        {
          method: 'POST',
          body: JSON.stringify({ query: nombre, curp }),
          headers: { Authorization: `ApiKey ${this.config.apiKey}` },
        }
      );
    }

    const hasMatches = Math.random() < 0.08;

    return createSimulatedResponse<ScreenPersonData>(
      {
        matches: hasMatches ? [{
          id: 'OS-001',
          caption: nombre,
          schema: 'Person',
          countries: ['mx'],
          datasets: ['sanctions', 'pep'],
          match_score: 0.92,
        }] : [],
        total_matches: hasMatches ? 1 : 0,
        query: { nombre, curp },
      },
      'open-sanctions',
      'OpenSanctions - Global Sanctions & PEP Database',
      startTime,
    );
  }

  protected async simulate<T>(endpoint: string, startTime: number): Promise<ProviderResponse<T>> {
    return {
      success: false,
      data: null,
      error: 'Simulation not available',
      meta: { provider: 'open-sanctions', source: endpoint, response_time_ms: Date.now() - startTime, cached: false, simulated: true },
    };
  }
}
