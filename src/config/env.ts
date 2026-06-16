// Environment variable validation and type-safe access
// All env vars are accessed through this module so they're validated once

function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key] ?? defaultValue;
  if (value === undefined) {
    console.warn(`[SynkData] Missing env var: ${key}`);
    return '';
  }
  return value;
}

function getEnvBool(key: string, defaultValue = false): boolean {
  const val = getEnv(key, String(defaultValue));
  return val === 'true' || val === '1';
}

function getEnvNumber(key: string, defaultValue: number): number {
  const val = getEnv(key, String(defaultValue));
  const num = parseInt(val, 10);
  return isNaN(num) ? defaultValue : num;
}

export const env = {
  // General
  environment: getEnv('ENVIRONMENT', 'development'),
  port: getEnvNumber('PORT', 8000),
  logLevel: getEnv('LOG_LEVEL', 'INFO'),
  fuzzyThreshold: getEnvNumber('FUZZY_THRESHOLD', 82),

  // Mexico KYC (RENAPO, SAT, IMSS, RND)
  mexicoKyc: {
    provider: getEnv('MEXICO_KYC_PROVIDER', 'mock'),
    apiKey: getEnv('MEXICO_KYC_API_KEY'),
    baseUrl: getEnv('MEXICO_KYC_BASE_URL', ''),
    endpoints: {
      renapoCurp: getEnv('ENDPOINT_RENAPO_CURP', '/mx/renapo/curp'),
      satRfc: getEnv('ENDPOINT_SAT_RFC', '/mx/sat/rfc'),
      satCsf: getEnv('ENDPOINT_SAT_CSF', '/mx/sat/constancia'),
      imssNss: getEnv('ENDPOINT_IMSS_NSS', '/mx/imss/nss'),
      rndDetenciones: getEnv('ENDPOINT_RND_DETENCIONES', '/mx/sspc/rnd'),
    },
    isConfigured: () => !!getEnv('MEXICO_KYC_API_KEY'),
  },

  // Biometrics
  biometrics: {
    provider: getEnv('BIOMETRICS_PROVIDER', 'mock'),
    apiKey: getEnv('BIOMETRICS_API_KEY'),
    ocrEnabled: getEnvBool('OCR_ENGINE_ENABLED', true),
    isConfigured: () => !!getEnv('BIOMETRICS_API_KEY'),
  },

  // Compliance
  compliance: {
    openSanctions: {
      apiKey: getEnv('OPENSANCTIONS_API_KEY'),
      baseUrl: getEnv('OPENSANCTIONS_BASE_URL', 'https://opensanctions.org'),
      isConfigured: () => !!getEnv('OPENSANCTIONS_API_KEY'),
    },
    mexico: {
      provider: getEnv('MEXICO_COMPLIANCE_PROVIDER', 'mock'),
      apiKey: getEnv('MEXICO_COMPLIANCE_API_KEY'),
      isConfigured: () => !!getEnv('MEXICO_COMPLIANCE_API_KEY'),
    },
  },

  // Digital Identity (OSINT)
  digitalIdentity: {
    hibp: {
      apiKey: getEnv('HIBP_API_KEY'),
      isConfigured: () => !!getEnv('HIBP_API_KEY'),
    },
    hunter: {
      apiKey: getEnv('HUNTER_API_KEY'),
      isConfigured: () => !!getEnv('HUNTER_API_KEY'),
    },
    numverify: {
      apiKey: getEnv('NUMVERIFY_API_KEY'),
      isConfigured: () => !!getEnv('NUMVERIFY_API_KEY'),
    },
    apiLayer: {
      apiKey: getEnv('APILAYER_KEY'),
      isConfigured: () => !!getEnv('APILAYER_KEY'),
    },
    osint: {
      workers: getEnvNumber('OSINT_USERNAME_WORKERS', 40),
      sherlockPath: getEnv('SHERLOCK_MODULE_PATH', ''),
      maigretPath: getEnv('MAIGRET_MODULE_PATH', ''),
      whatsMyNameJson: getEnv('WHATSMYNAME_DATA_JSON', ''),
    },
    linkedin: {
      apiKey: getEnv('SOCENG_LINKEDIN_API_KEY'),
      isConfigured: () => !!getEnv('SOCENG_LINKEDIN_API_KEY'),
    },
    proxyRotator: getEnv('PROXY_ROTATOR_URL', ''),
  },

  // Knowledge Graph
  neo4j: {
    uri: getEnv('NEO4J_URI', 'bolt://localhost:7687'),
    username: getEnv('NEO4J_USERNAME', 'neo4j'),
    password: getEnv('NEO4J_PASSWORD'),
    database: getEnv('NEO4J_DATABASE', 'synkdata_graph'),
    isConfigured: () => !!getEnv('NEO4J_PASSWORD'),
  },

  // AI Investigation
  ai: {
    provider: getEnv('AI_INVESTIGATION_PROVIDER', 'openai'),
    model: getEnv('AI_INVESTIGATION_MODEL', 'gpt-4o-mini'),
    apiKey: getEnv('AI_INVESTIGATION_API_KEY'),
    isConfigured: () => !!getEnv('AI_INVESTIGATION_API_KEY'),
  },

  // Security
  security: {
    jwtSecret: getEnv('JWT_SECRET_KEY', 'dev-secret-key'),
    apiKey: getEnv('API_KEY', 'dev-api-key'),
    jwtAlgorithm: getEnv('JWT_ALGORITHM', 'HS256'),
    jwtExpiration: getEnvNumber('JWT_EXPIRATION_MINUTES', 30),
  },

  // Cache
  cache: {
    redisUrl: getEnv('REDIS_URL', ''),
    ttl: getEnvNumber('CACHE_TTL_SECONDS', 3600),
    isConfigured: () => !!getEnv('REDIS_URL'),
  },

  // Rate Limiting
  rateLimit: {
    requests: getEnvNumber('RATE_LIMIT_REQUESTS', 100),
    period: getEnvNumber('RATE_LIMIT_PERIOD', 60),
  },

  // Email
  smtp: {
    host: getEnv('SMTP_HOST', ''),
    port: getEnvNumber('SMTP_PORT', 587),
    user: getEnv('SMTP_USER'),
    password: getEnv('SMTP_PASSWORD'),
    from: getEnv('SMTP_FROM', 'noreply@synkdata.io'),
    isConfigured: () => !!getEnv('SMTP_USER') && !!getEnv('SMTP_PASSWORD'),
  },

  // Monitoring
  monitoring: {
    sentryDsn: getEnv('SENTRY_DSN'),
    enableMetrics: getEnvBool('ENABLE_METRICS', true),
    dataRetentionDays: getEnvNumber('DATA_RETENTION_DAYS', 365),
    extendedAudit: getEnvBool('EXTENDED_AUDIT', true),
    cloudflareToken: getEnv('CLOUDFLARE_TOKEN'),
  },
} as const;

// Provider status summary for the UI
export function getProviderStatuses() {
  return {
    mexicoKyc: env.mexicoKyc.isConfigured(),
    biometrics: env.biometrics.isConfigured(),
    openSanctions: env.compliance.openSanctions.isConfigured(),
    mexicoCompliance: env.compliance.mexico.isConfigured(),
    hibp: env.digitalIdentity.hibp.isConfigured(),
    hunter: env.digitalIdentity.hunter.isConfigured(),
    numverify: env.digitalIdentity.numverify.isConfigured(),
    linkedin: env.digitalIdentity.linkedin.isConfigured(),
    neo4j: env.neo4j.isConfigured(),
    ai: env.ai.isConfigured(),
    redis: env.cache.isConfigured(),
    smtp: env.smtp.isConfigured(),
  };
}
