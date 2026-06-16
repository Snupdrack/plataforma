// Provider Interface - All providers must implement this
export interface ProviderConfig {
  name: string;
  provider: string;
  baseUrl: string;
  isConfigured: boolean;
}

export interface ProviderRequestOptions {
  timeout?: number;
  retries?: number;
  cacheKey?: string;
  cacheTtl?: number;
}

export interface ProviderResponse<T> {
  success: boolean;
  data: T | null;
  error?: string;
  meta: {
    provider: string;
    source: string;
    response_time_ms: number;
    cached: boolean;
    simulated: boolean;
  };
}

// Base provider class - all providers extend this
export abstract class BaseProvider<TConfig extends ProviderConfig> {
  protected config: TConfig;

  constructor(config: TConfig) {
    this.config = config;
  }

  protected async makeRequest<T>(
    url: string,
    options?: RequestInit,
    providerOptions?: ProviderRequestOptions
  ): Promise<ProviderResponse<T>> {
    const startTime = Date.now();
    const isSimulated = !this.config.isConfigured;

    if (isSimulated) {
      return this.simulate<T>(url, startTime);
    }

    try {
      const controller = new AbortController();
      const timeout = providerOptions?.timeout ?? 10000;
      setTimeout(() => controller.abort(), timeout);

      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...(options?.headers || {}),
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      return {
        success: true,
        data: data as T,
        meta: {
          provider: this.config.provider,
          source: this.config.name,
          response_time_ms: Date.now() - startTime,
          cached: false,
          simulated: false,
        },
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        error: error instanceof Error ? error.message : 'Unknown error',
        meta: {
          provider: this.config.provider,
          source: this.config.name,
          response_time_ms: Date.now() - startTime,
          cached: false,
          simulated: false,
        },
      };
    }
  }

  // Simulate response when API key is not configured
  protected abstract simulate<T>(endpoint: string, startTime: number): Promise<ProviderResponse<T>>;

  get isConfigured(): boolean {
    return this.config.isConfigured;
  }

  get providerName(): string {
    return this.config.provider;
  }
}

// Helper to create simulated responses with realistic delay
export async function createSimulatedResponse<T>(
  data: T,
  provider: string,
  source: string,
  startTime: number,
  delayMs = 500
): Promise<ProviderResponse<T>> {
  await new Promise((resolve) => setTimeout(resolve, delayMs + Math.random() * 500));
  return {
    success: true,
    data,
    meta: {
      provider,
      source,
      response_time_ms: Date.now() - startTime,
      cached: false,
      simulated: true,
    },
  };
}
