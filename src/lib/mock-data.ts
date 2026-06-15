import {
  CURPValidation, RFCValidation, RENAPORecord, SATRecord, IMSSRecord, RNDRecord,
  ScreeningResult, EmailIntelligence, PhoneIntelligence, UsernameResult,
  DigitalPresenceScore, SocialProfile, KnowledgeGraph, IdentityCorrelation,
  RiskAssessment, InvestigationReport, DashboardMetrics, APIEndpoint
} from './types';

// ============ IDENTITY VERIFICATION ============
export const mockCURPValidation: CURPValidation = {
  input: 'GOMR850315HDFRPN09',
  valid: true,
  formato_valido: true,
  digito_verificador: true,
  componentes: {
    nombre: 'Roberto',
    apellido_paterno: 'Gomez',
    apellido_materno: 'Rodriguez',
    fecha_nacimiento: '1985-03-15',
    sexo: 'H',
    entidad_federativa: 'Ciudad de Mexico',
  },
  inconsistencias: [],
  renapo_match: true,
};

export const mockRFCValidation: RFCValidation = {
  input: 'GORR850315S47',
  valid: true,
  tipo: 'fisica',
  homoclave: 'S47',
  situacion_fiscal: 'Activo',
  sat_activo: true,
  regimen_fiscal: 'Sueldos y Salarios e Ingresos Asimilados a Salarios',
};

// ============ GOVERNMENT INTELLIGENCE ============
export const mockRENAPO: RENAPORecord = {
  curp: 'GOMR850315HDFRPN09',
  nombre: 'Roberto Gomez Rodriguez',
  fecha_nacimiento: '1985-03-15',
  sexo: 'H',
  entidad_federativa: 'Ciudad de Mexico',
  match: true,
};

export const mockSAT: SATRecord = {
  rfc: 'GORR850315S47',
  constancia_fiscal: true,
  regimen_fiscal: 'Sueldos y Salarios',
  estatus: 'activo',
  match: true,
};

export const mockIMSS: IMSSRecord = {
  nss: '39015853157',
  vigencia: '2005-01-15 a presente',
  info_disponible: true,
};

export const mockRND: RNDRecord = {
  registro: false,
};

// ============ COMPLIANCE ============
export const mockScreeningResults: ScreeningResult[] = [
  { fuente: 'OFAC', match: false, coincidencias: [] },
  { fuente: 'ONU', match: false, coincidencias: [] },
  { fuente: 'OpenSanctions', match: false, coincidencias: [] },
  { fuente: 'PEP', match: false, coincidencias: [] },
  { fuente: 'Interpol', match: false, coincidencias: [] },
  { fuente: 'SAT 69-B', match: false, coincidencias: [] },
  { fuente: 'DOF', match: false, coincidencias: [] },
  { fuente: 'SCJN', match: false, coincidencias: [] },
];

export const mockScreeningWithMatch: ScreeningResult[] = [
  { fuente: 'OFAC', match: false, coincidencias: [] },
  { fuente: 'ONU', match: false, coincidencias: [] },
  {
    fuente: 'OpenSanctions',
    match: true,
    coincidencias: [
      { nombre: 'Roberto Gomez R.', lista: 'OpenSanctions PEP', score: 78, tipo: 'fuzzy' },
    ],
  },
  { fuente: 'PEP', match: false, coincidencias: [] },
  { fuente: 'Interpol', match: false, coincidencias: [] },
  { fuente: 'SAT 69-B', match: false, coincidencias: [] },
  { fuente: 'DOF', match: false, coincidencias: [] },
  { fuente: 'SCJN', match: false, coincidencias: [] },
];

// ============ DIGITAL IDENTITY ============
export const mockEmailIntel: EmailIntelligence = {
  email: 'roberto.gomez@techcorp.com',
  haveibeenpwned: { breached: true, breaches: ['LinkedIn 2021', 'Adobe 2019'] },
  hunter_valid: true,
  gravatar: true,
  mx_records: true,
  disposable: false,
  dominio_corporativo: true,
};

export const mockPhoneIntel: PhoneIntelligence = {
  phone: '+52 55 1234 5678',
  operador: 'Telcel',
  tipo_linea: 'Movil',
  pais: 'Mexico',
  spam_detected: false,
  reputacion: 'alta',
};

export const mockUsernameResult: UsernameResult = {
  username: 'snupdrack',
  platforms: [
    { name: 'GitHub', url: 'https://github.com/snupdrack', found: true },
    { name: 'GitLab', url: 'https://gitlab.com/snupdrack', found: true },
    { name: 'Reddit', url: 'https://reddit.com/user/snupdrack', found: true },
    { name: 'X (Twitter)', url: 'https://x.com/snupdrack', found: true },
    { name: 'Instagram', url: 'https://instagram.com/snupdrack', found: false },
    { name: 'TikTok', url: 'https://tiktok.com/@snupdrack', found: true },
    { name: 'Discord', url: 'https://discord.com/users/snupdrack', found: true },
  ],
  total_found: 5,
};

// ============ DIGITAL FOOTPRINT ============
export const mockDigitalScore: DigitalPresenceScore = {
  presence_score: 89,
  social_profiles: 12,
  developer_profiles: 4,
  business_presence: true,
};

export const mockSocialProfiles: SocialProfile[] = [
  { platform: 'LinkedIn', url: 'https://linkedin.com/in/rgomez', found: true, followers: 850, activity: 'alta' },
  { platform: 'GitHub', url: 'https://github.com/snupdrack', found: true, activity: 'alta' },
  { platform: 'GitLab', url: 'https://gitlab.com/snupdrack', found: true, activity: 'media' },
  { platform: 'X (Twitter)', url: 'https://x.com/snupdrack', found: true, followers: 340, activity: 'media' },
  { platform: 'Facebook', url: 'https://facebook.com/rgomez', found: true, followers: 220, activity: 'baja' },
  { platform: 'Instagram', url: 'https://instagram.com/snupdrack', found: false },
  { platform: 'Reddit', url: 'https://reddit.com/user/snupdrack', found: true, activity: 'media' },
  { platform: 'TikTok', url: 'https://tiktok.com/@snupdrack', found: true, followers: 120, activity: 'baja' },
  { platform: 'Telegram', url: 'https://t.me/snupdrack', found: true, activity: 'media' },
  { platform: 'Discord', url: 'https://discord.com/users/snupdrack', found: true, activity: 'alta' },
  { platform: 'Medium', url: 'https://medium.com/@snupdrack', found: true, activity: 'baja' },
  { platform: 'Dev.to', url: 'https://dev.to/snupdrack', found: true, activity: 'media' },
];

// ============ RELATIONSHIP INTELLIGENCE ============
export const mockKnowledgeGraph: KnowledgeGraph = {
  nodes: [
    { id: 'persona-1', label: 'Roberto Gomez Rodriguez', type: 'persona' },
    { id: 'curp-1', label: 'GOMR850315HDFRPN09', type: 'curp', value: 'CURP' },
    { id: 'rfc-1', label: 'GORR850315S47', type: 'rfc', value: 'RFC' },
    { id: 'email-1', label: 'roberto.gomez@techcorp.com', type: 'email' },
    { id: 'phone-1', label: '+52 55 1234 5678', type: 'telefono' },
    { id: 'empresa-1', label: 'TechCorp Solutions S.A. de C.V.', type: 'empresa' },
    { id: 'dominio-1', label: 'techcorp.com', type: 'dominio' },
    { id: 'github-1', label: 'snupdrack', type: 'username' },
    { id: 'linkedin-1', label: 'Roberto Gomez', type: 'red_social' },
  ],
  edges: [
    { source: 'persona-1', target: 'curp-1', label: 'tiene CURP' },
    { source: 'persona-1', target: 'rfc-1', label: 'tiene RFC' },
    { source: 'persona-1', target: 'email-1', label: 'usa email' },
    { source: 'persona-1', target: 'phone-1', label: 'telefono' },
    { source: 'persona-1', target: 'empresa-1', label: 'empleado en' },
    { source: 'email-1', target: 'dominio-1', label: 'dominio' },
    { source: 'persona-1', target: 'github-1', label: 'username' },
    { source: 'persona-1', target: 'linkedin-1', label: 'perfil' },
  ],
};

// ============ IDENTITY CORRELATION ============
export const mockCorrelation: IdentityCorrelation = {
  identity_confidence: 96,
  data_points_matched: 8,
  data_points_total: 9,
  details: [
    { field: 'Nombre', matched: true, confidence: 98 },
    { field: 'CURP', matched: true, confidence: 100 },
    { field: 'RFC', matched: true, confidence: 100 },
    { field: 'Correo electronico', matched: true, confidence: 95 },
    { field: 'Telefono', matched: true, confidence: 90 },
    { field: 'Dominio', matched: true, confidence: 88 },
    { field: 'Empresa', matched: true, confidence: 92 },
    { field: 'Redes Sociales', matched: true, confidence: 85 },
    { field: 'Username', matched: false, confidence: 60 },
  ],
};

// ============ RISK INTELLIGENCE ============
export const mockRiskAssessment: RiskAssessment = {
  trust_score: 92,
  risk_score: 8,
  recommendation: 'APPROVE',
  trust_factors: [
    { factor: 'RENAPO valido', score: 20, weight: 20 },
    { factor: 'RFC valido', score: 15, weight: 15 },
    { factor: 'SAT activo', score: 15, weight: 15 },
    { factor: 'Sin sanciones', score: 20, weight: 20 },
    { factor: 'Presencia profesional', score: 10, weight: 10 },
    { factor: 'GitHub activo', score: 5, weight: 5 },
    { factor: 'LinkedIn encontrado', score: 5, weight: 5 },
  ],
  risk_factors: [
    { factor: 'RND positivo', score: 0, weight: 100 },
    { factor: 'OpenSanctions Match', score: 0, weight: 100 },
    { factor: 'OFAC Match', score: 0, weight: 100 },
    { factor: 'Correo temporal', score: 0, weight: 20 },
    { factor: 'Identidad inconsistente', score: 8, weight: 50 },
  ],
};

// ============ AI INVESTIGATION ============
export const mockInvestigationReport: InvestigationReport = {
  subject: 'Roberto Gomez Rodriguez',
  fecha: new Date().toISOString().split('T')[0],
  nivel_confianza: 'Alto',
  curp_valida: true,
  rfc_valido: true,
  sanciones: false,
  presencia_digital: true,
  nivel_riesgo: 'Bajo',
  recomendacion: 'APROBAR',
  resumen: 'La identidad presenta un nivel alto de confianza. La CURP fue validada exitosamente contra RENAPO. El RFC presenta coincidencia con registros del SAT. No se encontraron coincidencias en listas de sanciones nacionales o internacionales. Se identifico presencia digital consistente mediante perfiles profesionales y actividad publica verificable. Nivel de riesgo: Bajo. Recomendacion: APROBAR.',
};

// ============ ANALYTICS ============
export const mockDashboardMetrics: DashboardMetrics = {
  solicitudes_procesadas: 12847,
  distribucion_riesgo: { bajo: 8421, medio: 3156, alto: 987, critico: 283 },
  alertas: 47,
  coincidencias_sancionatorias: 12,
  trust_score_promedio: 84.7,
  casos_aprobados: 10293,
  casos_rechazados: 1567,
  tendencia: Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    return {
      fecha: d.toISOString().split('T')[0],
      solicitudes: 350 + Math.floor(Math.random() * 200),
      aprobados: 280 + Math.floor(Math.random() * 150),
      rechazados: 30 + Math.floor(Math.random() * 60),
    };
  }),
};

// ============ API DOCS ============
export const mockAPIEndpoints: APIEndpoint[] = [
  {
    method: 'POST',
    path: '/api/verify',
    description: 'Verificacion integral de identidad (CURP + RFC + Screening + Risk)',
    requestBody: JSON.stringify({ curp: 'GOMR850315HDFRPN09', rfc: 'GORR850315S47', email: 'roberto@email.com', phone: '+525512345678' }, null, 2),
    responseExample: JSON.stringify({ trust_score: 92, risk_score: 8, recommendation: 'APPROVE', curp_valid: true, rfc_valid: true, screening_clear: true }, null, 2),
  },
  {
    method: 'POST',
    path: '/api/curp',
    description: 'Validacion de CURP contra RENAPO con extraccion de componentes',
    requestBody: JSON.stringify({ curp: 'GOMR850315HDFRPN09' }, null, 2),
    responseExample: JSON.stringify({ valid: true, renapo_match: true, componentes: { nombre: 'Roberto', fecha_nacimiento: '1985-03-15' } }, null, 2),
  },
  {
    method: 'POST',
    path: '/api/rfc',
    description: 'Validacion de RFC persona fisica/moral contra SAT',
    requestBody: JSON.stringify({ rfc: 'GORR850315S47' }, null, 2),
    responseExample: JSON.stringify({ valid: true, sat_activo: true, regimen_fiscal: 'Sueldos y Salarios' }, null, 2),
  },
  {
    method: 'POST',
    path: '/api/screening',
    description: 'Screening de compliance contra listas nacionales e internacionales',
    requestBody: JSON.stringify({ nombre: 'Roberto Gomez Rodriguez', curp: 'GOMR850315HDFRPN09' }, null, 2),
    responseExample: JSON.stringify({ results: [{ fuente: 'OFAC', match: false }, { fuente: 'OpenSanctions', match: false }], total_lists: 8, matches: 0 }, null, 2),
  },
  {
    method: 'POST',
    path: '/api/identity',
    description: 'Motor de correlacion de identidad con scoring de confianza',
    requestBody: JSON.stringify({ nombre: 'Roberto Gomez Rodriguez', curp: 'GOMR850315HDFRPN09', rfc: 'GORR850315S47', email: 'roberto@email.com', phone: '+525512345678' }, null, 2),
    responseExample: JSON.stringify({ identity_confidence: 96, data_points_matched: 8, data_points_total: 9 }, null, 2),
  },
  {
    method: 'POST',
    path: '/api/risk',
    description: 'Evaluacion de riesgo con Trust Score y Risk Score',
    requestBody: JSON.stringify({ subject: { curp: 'GOMR850315HDFRPN09', rfc: 'GORR850315S47', email: 'roberto@email.com' } }, null, 2),
    responseExample: JSON.stringify({ trust_score: 92, risk_score: 8, recommendation: 'APPROVE' }, null, 2),
  },
];
