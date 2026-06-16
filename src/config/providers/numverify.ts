import { BaseProvider, ProviderConfig, ProviderResponse, createSimulatedResponse } from './base';
import { env } from '@/config/env';

interface NumVerifyConfig extends ProviderConfig {
  apiKey: string;
}

interface PhoneValidationData {
  phone: string;
  valid: boolean;
  number: string;
  local_format: string;
  international_format: string;
  country_code: string;
  country_name: string;
  location: string;
  carrier: string;
  line_type: 'mobile' | 'landline' | 'voip' | 'unknown';
}

export class NumVerifyProvider extends BaseProvider<NumVerifyConfig> {
  constructor() {
    super({
      name: 'NumVerify',
      provider: 'numverify',
      baseUrl: 'http://apilayer.net/api',
      apiKey: env.digitalIdentity.numverify.apiKey,
      isConfigured: env.digitalIdentity.numverify.isConfigured(),
    });
  }

  async validatePhone(phone: string): Promise<ProviderResponse<PhoneValidationData>> {
    const startTime = Date.now();

    if (this.config.isConfigured) {
      return this.makeRequest<PhoneValidationData>(
        `${this.config.baseUrl}/validate?access_key=${this.config.apiKey}&number=${encodeURIComponent(phone)}`
      );
    }

    const isValid = /^\+?\d{10,15}$/.test(phone.replace(/[\s\-()]/g, ''));
    const cleaned = phone.replace(/[\s\-()]/g, '');
    const isMexican = cleaned.startsWith('+52') || cleaned.startsWith('52') || cleaned.startsWith('044');

    return createSimulatedResponse<PhoneValidationData>(
      {
        phone,
        valid: isValid,
        number: cleaned,
        local_format: isMexican ? cleaned.slice(-10) : cleaned,
        international_format: isMexican ? `+52 ${cleaned.slice(-10)}` : `+1 ${cleaned}`,
        country_code: isMexican ? 'MX' : 'US',
        country_name: isMexican ? 'Mexico' : 'United States',
        location: isMexican ? 'Ciudad de Mexico' : 'Unknown',
        carrier: isMexican ? 'Telcel' : 'Unknown',
        line_type: isMexican ? 'mobile' : 'unknown',
      },
      'numverify',
      'NumVerify - Phone Number Validation',
      startTime,
    );
  }

  protected async simulate<T>(endpoint: string, startTime: number): Promise<ProviderResponse<T>> {
    return {
      success: false,
      data: null,
      error: 'Simulation not available',
      meta: { provider: 'numverify', source: endpoint, response_time_ms: Date.now() - startTime, cached: false, simulated: true },
    };
  }
}
