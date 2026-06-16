import { BaseProvider, ProviderConfig, ProviderResponse, createSimulatedResponse } from './base';
import { env } from '@/config/env';

interface HIBPConfig extends ProviderConfig {
  apiKey: string;
}

interface BreachData {
  email: string;
  breaches: {
    name: string;
    title: string;
    domain: string;
    breach_date: string;
    description: string;
    data_classes: string[];
    pwn_count: number;
    is_verified: boolean;
  }[];
  total_breaches: number;
}

export class HIBPProvider extends BaseProvider<HIBPConfig> {
  constructor() {
    super({
      name: 'Have I Been Pwned',
      provider: 'hibp',
      baseUrl: 'https://haveibeenpwned.com/api/v3',
      apiKey: env.digitalIdentity.hibp.apiKey,
      isConfigured: env.digitalIdentity.hibp.isConfigured(),
    });
  }

  async checkBreaches(email: string): Promise<ProviderResponse<BreachData>> {
    const startTime = Date.now();

    if (this.config.isConfigured) {
      return this.makeRequest<BreachData>(
        `${this.config.baseUrl}/breachedaccount/${encodeURIComponent(email)}`,
        {
          headers: {
            'hibp-api-key': this.config.apiKey,
            'user-agent': 'SynkData-Platform',
          },
        }
      );
    }

    const hasBreaches = Math.random() > 0.3;
    const breachNames = ['LinkedIn', 'Adobe', 'Dropbox', 'MySpace', 'Yahoo', 'Canva', 'Zynga', 'Dubsmash'];
    const numBreaches = hasBreaches ? Math.floor(Math.random() * 3) + 1 : 0;

    const breaches = Array.from({ length: numBreaches }, (_, i) => ({
      name: breachNames[i % breachNames.length].toLowerCase(),
      title: breachNames[i % breachNames.length],
      domain: `${breachNames[i % breachNames.length].toLowerCase()}.com`,
      breach_date: `202${Math.floor(Math.random() * 4)}-0${Math.floor(Math.random() * 9) + 1}-15`,
      description: `${breachNames[i % breachNames.length]} suffered a data breach`,
      data_classes: ['Email addresses', 'Passwords', 'Names'],
      pwn_count: Math.floor(Math.random() * 100000000) + 1000000,
      is_verified: true,
    }));

    return createSimulatedResponse<BreachData>(
      { email, breaches, total_breaches: breaches.length },
      'hibp',
      'HIBP - Have I Been Pwned',
      startTime,
    );
  }

  protected async simulate<T>(endpoint: string, startTime: number): Promise<ProviderResponse<T>> {
    return {
      success: false,
      data: null,
      error: 'Simulation not available',
      meta: { provider: 'hibp', source: endpoint, response_time_ms: Date.now() - startTime, cached: false, simulated: true },
    };
  }
}
