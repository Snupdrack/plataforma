// Navigation & Module Types
export type ModuleId =
  | 'dashboard'
  | 'identity-verification'
  | 'government-intelligence'
  | 'compliance-intelligence'
  | 'digital-identity'
  | 'digital-footprint'
  | 'relationship-intelligence'
  | 'identity-correlation'
  | 'risk-intelligence'
  | 'ai-investigation'
  | 'analytics'
  | 'api-docs';

export interface NavItem {
  id: ModuleId;
  label: string;
  icon: string; // Lucide icon name
  badge?: string;
  group: 'core' | 'intelligence' | 'engine' | 'platform';
}

// Identity Verification
export interface CURPValidation {
  input: string;
  valid: boolean;
  formato_valido: boolean;
  digito_verificador: boolean;
  componentes: {
    nombre: string;
    apellido_paterno: string;
    apellido_materno: string;
    fecha_nacimiento: string;
    sexo: string;
    entidad_federativa: string;
  } | null;
  inconsistencias: string[];
  renapo_match: boolean;
}

export interface RFCValidation {
  input: string;
  valid: boolean;
  tipo: 'fisica' | 'moral';
  homoclave: string;
  situacion_fiscal: string;
  sat_activo: boolean;
  regimen_fiscal: string;
}

// Government Intelligence
export interface RENAPORecord {
  curp: string;
  nombre: string;
  fecha_nacimiento: string;
  sexo: string;
  entidad_federativa: string;
  match: boolean;
}

export interface SATRecord {
  rfc: string;
  constancia_fiscal: boolean;
  regimen_fiscal: string;
  estatus: 'activo' | 'inactivo';
  match: boolean;
}

export interface IMSSRecord {
  nss: string;
  vigencia: string;
  info_disponible: boolean;
}

export interface RNDRecord {
  registro: boolean;
  fecha_detencion?: string;
  autoridad?: string;
  ubicacion?: string;
}

// Compliance
export interface ScreeningResult {
  fuente: string;
  match: boolean;
  coincidencias: ScreeningMatch[];
}

export interface ScreeningMatch {
  nombre: string;
  lista: string;
  score: number;
  tipo: 'exacta' | 'fuzzy' | 'fonetica';
}

// Digital Identity
export interface EmailIntelligence {
  email: string;
  haveibeenpwned: { breached: boolean; breaches: string[] };
  hunter_valid: boolean;
  gravatar: boolean;
  mx_records: boolean;
  disposable: boolean;
  dominio_corporativo: boolean;
}

export interface PhoneIntelligence {
  phone: string;
  operador: string;
  tipo_linea: string;
  pais: string;
  spam_detected: boolean;
  reputacion: 'alta' | 'media' | 'baja';
}

export interface UsernameResult {
  username: string;
  platforms: { name: string; url: string; found: boolean }[];
  total_found: number;
}

// Digital Footprint
export interface DigitalPresenceScore {
  presence_score: number;
  social_profiles: number;
  developer_profiles: number;
  business_presence: boolean;
}

export interface SocialProfile {
  platform: string;
  url: string;
  found: boolean;
  followers?: number;
  activity?: 'alta' | 'media' | 'baja';
}

// Relationship
export interface GraphNode {
  id: string;
  label: string;
  type: 'persona' | 'empresa' | 'curp' | 'rfc' | 'email' | 'telefono' | 'dominio' | 'red_social' | 'username';
  value?: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  label: string;
}

export interface KnowledgeGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

// Correlation
export interface IdentityCorrelation {
  identity_confidence: number;
  data_points_matched: number;
  data_points_total: number;
  details: { field: string; matched: boolean; confidence: number }[];
}

// Risk
export interface RiskAssessment {
  trust_score: number;
  risk_score: number;
  recommendation: 'APPROVE' | 'REVIEW' | 'REJECT';
  trust_factors: { factor: string; score: number; weight: number }[];
  risk_factors: { factor: string; score: number; weight: number }[];
}

// AI Investigation
export interface InvestigationReport {
  subject: string;
  fecha: string;
  nivel_confianza: string;
  curp_valida: boolean;
  rfc_valido: boolean;
  sanciones: boolean;
  presencia_digital: boolean;
  nivel_riesgo: 'Bajo' | 'Medio' | 'Alto' | 'Critico';
  recomendacion: string;
  resumen: string;
}

// Analytics
export interface DashboardMetrics {
  solicitudes_procesadas: number;
  distribucion_riesgo: { bajo: number; medio: number; alto: number; critico: number };
  alertas: number;
  coincidencias_sancionatorias: number;
  trust_score_promedio: number;
  casos_aprobados: number;
  casos_rechazados: number;
  tendencia: { fecha: string; solicitudes: number; aprobados: number; rechazados: number }[];
}

// API
export interface APIEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  requestBody?: string;
  responseExample?: string;
}
