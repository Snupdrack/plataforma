import { BaseProvider, ProviderConfig, ProviderResponse, createSimulatedResponse } from './base';
import { env } from '@/config/env';

interface HunterConfig extends ProviderConfig {
  apiKey: string;
}

interface EmailVerificationData {
  email: string;
  result: 'deliverable' | 'undeliverable' | 'risky' | 'unknown';
  score: number;
  regexp: boolean;
  smtp_check: boolean;
  smtp_server: string | null;
  accept_all: boolean | null;
  gibberish: boolean;
  disposable: boolean;
  webmail: boolean;
  mx_records: boolean;
}

export class HunterProvider extends BaseProvider<HunterConfig> {
  constructor() {
    super({
      name: 'Hunter.io',
      provider: 'hunter',
      baseUrl: 'https://api.hunter.io/v2',
      apiKey: env.digitalIdentity.hunter.apiKey,
      isConfigured: env.digitalIdentity.hunter.isConfigured(),
    });
  }

  async verifyEmail(email: string): Promise<ProviderResponse<EmailVerificationData>> {
    const startTime = Date.now();

    if (this.config.isConfigured) {
      return this.makeRequest<EmailVerificationData>(
        `${this.config.baseUrl}/email-verifier?email=${encodeURIComponent(email)}&api_key=${this.config.apiKey}`
      );
    }

    const results: Array<'deliverable' | 'undeliverable' | 'risky' | 'unknown'> = ['deliverable', 'deliverable', 'deliverable', 'risky', 'undeliverable'];
    const result = results[Math.floor(Math.random() * results.length)];
    const isWebmail = ['gmail.com', 'hotmail.com', 'yahoo.com', 'outlook.com'].some(d => email.includes(d));

    return createSimulatedResponse<EmailVerificationData>(
      {
        email,
        result,
        score: result === 'deliverable' ? 95 : result === 'risky' ? 50 : 10,
        regexp: true,
        smtp_check: result !== 'unknown',
        smtp_server: result !== 'unknown' ? `smtp.${email.split('@')[1]}` : null,
        accept_all: result === 'risky' ? true : null,
        gibberish: false,
        disposable: false,
        webmail: isWebmail,
        mx_records: true,
      },
      'hunter',
      'Hunter.io - Email Verification',
      startTime,
    );
  }

  protected async simulate<T>(endpoint: string, startTime: number): Promise<ProviderResponse<T>> {
    return {
      success: false,
      data: null,
      error: 'Simulation not available',
      meta: { provider: 'hunter', source: endpoint, response_time_ms: Date.now() - startTime, cached: false, simulated: true },
    };
  }
}
