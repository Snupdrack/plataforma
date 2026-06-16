import { MexicoKYCProvider } from './mexico-kyc';
import { OpenSanctionsProvider } from './open-sanctions';
import { MexicoComplianceProvider } from './mexico-compliance';
import { HIBPProvider } from './hibp';
import { HunterProvider } from './hunter';
import { NumVerifyProvider } from './numverify';
import { Neo4jProvider } from './neo4j';
import { OpenAIProvider } from './openai';
import { BiometricsProvider } from './biometrics';
import { OSINTProvider } from './osint';

// Provider registry - single source of truth for all data providers
export const providers = {
  mexicoKyc: new MexicoKYCProvider(),
  openSanctions: new OpenSanctionsProvider(),
  mexicoCompliance: new MexicoComplianceProvider(),
  hibp: new HIBPProvider(),
  hunter: new HunterProvider(),
  numverify: new NumVerifyProvider(),
  neo4j: new Neo4jProvider(),
  openai: new OpenAIProvider(),
  biometrics: new BiometricsProvider(),
  osint: new OSINTProvider(),
};

// Provider status - returns which providers have API keys configured
export function getProviderStatus(): Record<string, { name: string; provider: string; configured: boolean }> {
  return {
    mexicoKyc: { name: providers.mexicoKyc.providerName, provider: 'mexico-kyc', configured: providers.mexicoKyc.isConfigured },
    openSanctions: { name: providers.openSanctions.providerName, provider: 'open-sanctions', configured: providers.openSanctions.isConfigured },
    mexicoCompliance: { name: providers.mexicoCompliance.providerName, provider: 'mexico-compliance', configured: providers.mexicoCompliance.isConfigured },
    hibp: { name: providers.hibp.providerName, provider: 'hibp', configured: providers.hibp.isConfigured },
    hunter: { name: providers.hunter.providerName, provider: 'hunter', configured: providers.hunter.isConfigured },
    numverify: { name: providers.numverify.providerName, provider: 'numverify', configured: providers.numverify.isConfigured },
    neo4j: { name: providers.neo4j.providerName, provider: 'neo4j', configured: providers.neo4j.isConfigured },
    openai: { name: providers.openai.providerName, provider: 'openai', configured: providers.openai.isConfigured },
    biometrics: { name: providers.biometrics.providerName, provider: 'biometrics', configured: providers.biometrics.isConfigured },
    osint: { name: providers.osint.providerName, provider: 'osint', configured: providers.osint.isConfigured },
  };
}

export type Providers = typeof providers;
