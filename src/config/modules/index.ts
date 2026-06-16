export interface ModuleDefinition {
  id: string;
  label: string;
  description: string;
  icon: string; // Lucide icon name
  group: 'core' | 'intelligence' | 'engine' | 'platform';
  providers: string[]; // Provider IDs this module depends on
  route?: string; // API base route
  roadmap?: boolean; // Is this module still in roadmap?
  version: string;
}

export const MODULE_REGISTRY: ModuleDefinition[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    description: 'Panel ejecutivo de metricas',
    icon: 'LayoutDashboard',
    group: 'core',
    providers: [],
    version: '1.0.0',
  },
  {
    id: 'identity-verification',
    label: 'Identity Verification',
    description: 'Validacion CURP, RFC, Documentos y Biometria',
    icon: 'Shield',
    group: 'core',
    providers: ['mexicoKyc', 'biometrics'],
    version: '1.0.0',
  },
  {
    id: 'government-intelligence',
    label: 'Government Intelligence',
    description: 'RENAPO, SAT, IMSS, RND',
    icon: 'Building2',
    group: 'core',
    providers: ['mexicoKyc'],
    route: '/api/renapo',
    version: '1.0.0',
  },
  {
    id: 'compliance-intelligence',
    label: 'Compliance Intelligence',
    description: 'Screening global y de Mexico',
    icon: 'Scale',
    group: 'intelligence',
    providers: ['openSanctions', 'mexicoCompliance'],
    route: '/api/screening',
    version: '1.0.0',
  },
  {
    id: 'digital-identity',
    label: 'Digital Identity',
    description: 'Email, Phone y Username Intelligence',
    icon: 'Wifi',
    group: 'intelligence',
    providers: ['hibp', 'hunter', 'numverify', 'osint'],
    route: '/api/email-intel',
    version: '1.0.0',
  },
  {
    id: 'digital-footprint',
    label: 'Digital Footprint',
    description: 'Social Discovery y Presence Score',
    icon: 'Globe',
    group: 'intelligence',
    providers: ['osint', 'linkedin'],
    version: '1.0.0',
  },
  {
    id: 'relationship-intelligence',
    label: 'Relationship Intelligence',
    description: 'Knowledge Graph Engine',
    icon: 'Network',
    group: 'intelligence',
    providers: ['neo4j'],
    version: '1.0.0',
  },
  {
    id: 'identity-correlation',
    label: 'Identity Correlation',
    description: 'Motor de correlacion de identidad',
    icon: 'Link2',
    group: 'engine',
    providers: ['mexicoKyc', 'hibp', 'hunter', 'numverify', 'osint'],
    version: '1.0.0',
  },
  {
    id: 'risk-intelligence',
    label: 'Risk Intelligence',
    description: 'Trust Score y Risk Score',
    icon: 'AlertTriangle',
    group: 'engine',
    providers: ['mexicoKyc', 'openSanctions', 'mexicoCompliance'],
    version: '1.0.0',
  },
  {
    id: 'ai-investigation',
    label: 'AI Investigation',
    description: 'Motor de investigacion con IA',
    icon: 'Brain',
    group: 'engine',
    providers: ['openai'],
    route: '/api/investigate',
    version: '1.0.0',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    description: 'Dashboard de metricas y tendencias',
    icon: 'BarChart3',
    group: 'platform',
    providers: [],
    version: '1.0.0',
  },
  {
    id: 'api-docs',
    label: 'API Docs',
    description: 'Documentacion de endpoints e integraciones',
    icon: 'Code2',
    group: 'platform',
    providers: [],
    version: '1.0.0',
  },
];

export function getModuleById(id: string): ModuleDefinition | undefined {
  return MODULE_REGISTRY.find(m => m.id === id);
}

export function getModulesByGroup(group: ModuleDefinition['group']): ModuleDefinition[] {
  return MODULE_REGISTRY.filter(m => m.group === group);
}

export function getProviderDependencies(moduleId: string): string[] {
  const mod = getModuleById(moduleId);
  return mod?.providers ?? [];
}
