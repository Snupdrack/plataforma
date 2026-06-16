import { BaseProvider, ProviderConfig, ProviderResponse, createSimulatedResponse } from './base';
import { env } from '@/config/env';

interface MexicoKYCConfig extends ProviderConfig {
  apiKey: string;
  baseUrl: string;
  endpoints: typeof env.mexicoKyc.endpoints;
}

// CURP data types
interface CURPData {
  curp: string;
  nombre: string;
  apellido_paterno: string;
  apellido_materno: string;
  fecha_nacimiento: string;
  sexo: string;
  entidad_federativa: string;
  formato_valido: boolean;
  digito_verificador: boolean;
  renapo_match: boolean;
  inconsistencias: string[];
}

// RFC data types
interface RFCData {
  rfc: string;
  tipo: 'fisica' | 'moral';
  homoclave: string;
  situacion_fiscal: string;
  sat_activo: boolean;
  regimen_fiscal: string;
  fecha_alta?: string;
  obligaciones_fiscales?: string[];
}

// IMSS data types
interface IMSSData {
  nss: string;
  vigencia: string;
  info_disponible: boolean;
  empleado_en: string[];
  semanas_cotizadas?: number;
  tipo_pension?: string;
}

// RND data types
interface RNDData {
  registro: boolean;
  detenciones: {
    fecha_detencion: string;
    autoridad_responsable: string;
    ubicacion: string;
    delito?: string;
    situacion?: string;
  }[];
  total_registros: number;
}

const entidadCodes: Record<string, string> = {
  AS: 'Aguascalientes', BC: 'Baja California', BS: 'Baja California Sur',
  CC: 'Campeche', CL: 'Coahuila', CM: 'Colima', CS: 'Chiapas',
  CH: 'Chihuahua', DF: 'Ciudad de Mexico', DG: 'Durango',
  GT: 'Guanajuato', GR: 'Guerrero', HG: 'Hidalgo',
  JC: 'Jalisco', MC: 'Mexico', MN: 'Michoacan',
  MS: 'Morelos', NT: 'Nayarit', NL: 'Nuevo Leon',
  OC: 'Oaxaca', PL: 'Puebla', QT: 'Queretaro',
  QR: 'Quintana Roo', SP: 'San Luis Potosi', SL: 'Sinaloa',
  SR: 'Sonora', TC: 'Tabasco', TS: 'Tamaulipas',
  TL: 'Tlaxcala', VZ: 'Veracruz', YN: 'Yucatan',
  ZS: 'Zacatecas', NE: 'Nacido en el Extranjero',
};

const regimenesFiscales = [
  'Sueldos y Salarios e Ingresos Asimilados a Salarios',
  'Régimen de las Personas Físicas con Actividad Empresarial y Profesional',
  'Régimen de Incorporación Fiscal',
  'Régimen Simplificado de Confianza',
  'Arrendamiento',
];

export class MexicoKYCProvider extends BaseProvider<MexicoKYCConfig> {
  constructor() {
    super({
      name: 'Mexico KYC',
      provider: 'mexico-kyc',
      baseUrl: env.mexicoKyc.baseUrl,
      apiKey: env.mexicoKyc.apiKey,
      endpoints: env.mexicoKyc.endpoints,
      isConfigured: env.mexicoKyc.isConfigured(),
    });
  }

  async validateCURP(curp: string): Promise<ProviderResponse<CURPData>> {
    const startTime = Date.now();
    const curpUpper = curp.toUpperCase().trim();
    const formato_valido = this.validateCURPFormat(curpUpper);

    if (!formato_valido) {
      return {
        success: false,
        data: {
          curp: curpUpper,
          nombre: '', apellido_paterno: '', apellido_materno: '',
          fecha_nacimiento: '', sexo: '', entidad_federativa: '',
          formato_valido: false,
          digito_verificador: false,
          renapo_match: false,
          inconsistencias: ['Formato de CURP invalido'],
        },
        error: 'Formato de CURP invalido',
        meta: { provider: 'mexico-kyc', source: 'RENAPO', response_time_ms: Date.now() - startTime, cached: false, simulated: !this.config.isConfigured },
      };
    }

    if (this.config.isConfigured) {
      return this.makeRequest<CURPData>(
        `${this.config.baseUrl}${this.config.endpoints.renapoCurp}`,
        { method: 'POST', body: JSON.stringify({ curp: curpUpper }) }
      );
    }

    const componentes = this.extractCURPComponents(curpUpper);
    return createSimulatedResponse<CURPData>(
      {
        curp: curpUpper,
        ...componentes,
        formato_valido: true,
        digito_verificador: true,
        renapo_match: true,
        inconsistencias: [],
      },
      'mexico-kyc',
      'RENAPO - Registro Nacional de Poblacion',
      startTime,
    );
  }

  async validateRFC(rfc: string): Promise<ProviderResponse<RFCData>> {
    const startTime = Date.now();
    const rfcUpper = rfc.toUpperCase().trim();
    const validation = this.validateRFCFormat(rfcUpper);

    if (!validation.valid) {
      return {
        success: false,
        data: {
          rfc: rfcUpper, tipo: 'fisica', homoclave: '',
          situacion_fiscal: 'Formato invalido', sat_activo: false, regimen_fiscal: '',
        },
        error: 'Formato de RFC invalido',
        meta: { provider: 'mexico-kyc', source: 'SAT', response_time_ms: Date.now() - startTime, cached: false, simulated: !this.config.isConfigured },
      };
    }

    if (this.config.isConfigured) {
      return this.makeRequest<RFCData>(
        `${this.config.baseUrl}${this.config.endpoints.satRfc}`,
        { method: 'POST', body: JSON.stringify({ rfc: rfcUpper }) }
      );
    }

    const homoclave = rfcUpper.substring(rfcUpper.length - 3);
    const isActive = Math.random() > 0.1;

    return createSimulatedResponse<RFCData>(
      {
        rfc: rfcUpper,
        tipo: validation.tipo,
        homoclave,
        situacion_fiscal: isActive ? 'Activo' : 'Inactivo',
        sat_activo: isActive,
        regimen_fiscal: isActive ? regimenesFiscales[Math.floor(Math.random() * regimenesFiscales.length)] : 'No aplicable',
        fecha_alta: isActive ? '2015-03-20' : undefined,
        obligaciones_fiscales: isActive ? ['Declaración Anual', 'Pagos Provisionales'] : [],
      },
      'mexico-kyc',
      'SAT - Servicio de Administracion Tributaria',
      startTime,
    );
  }

  async verifyIMSS(nss: string, curp?: string): Promise<ProviderResponse<IMSSData>> {
    const startTime = Date.now();

    if (this.config.isConfigured) {
      return this.makeRequest<IMSSData>(
        `${this.config.baseUrl}${this.config.endpoints.imssNss}`,
        { method: 'POST', body: JSON.stringify({ nss, curp }) }
      );
    }

    const hasInfo = Math.random() > 0.15;
    const nssValue = nss || '39015853157';

    return createSimulatedResponse<IMSSData>(
      {
        nss: nssValue,
        vigencia: hasInfo ? '2005-01-15 a presente' : 'Sin vigencia registrada',
        info_disponible: hasInfo,
        empleado_en: hasInfo ? ['TechCorp Solutions S.A. de C.V.'] : [],
        semanas_cotizadas: hasInfo ? 487 : undefined,
        tipo_pension: undefined,
      },
      'mexico-kyc',
      'IMSS - Instituto Mexicano del Seguro Social',
      startTime,
    );
  }

  async checkRND(nombre: string, curp?: string): Promise<ProviderResponse<RNDData>> {
    const startTime = Date.now();

    if (this.config.isConfigured) {
      return this.makeRequest<RNDData>(
        `${this.config.baseUrl}${this.config.endpoints.rndDetenciones}`,
        { method: 'POST', body: JSON.stringify({ nombre, curp }) }
      );
    }

    const hasRecords = Math.random() < 0.05;

    return createSimulatedResponse<RNDData>(
      {
        registro: hasRecords,
        detenciones: hasRecords ? [{
          fecha_detencion: '2020-05-15',
          autoridad_responsable: 'PGJ CDMX',
          ubicacion: 'Ciudad de Mexico',
          delito: 'Robo a mano armada',
          situacion: 'Cerrado',
        }] : [],
        total_registros: hasRecords ? 1 : 0,
      },
      'mexico-kyc',
      'RND - Registro Nacional de Detenciones',
      startTime,
    );
  }

  private validateCURPFormat(curp: string): boolean {
    const curpRegex = /^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[A-Z0-9][0-9]$/;
    return curpRegex.test(curp);
  }

  private validateRFCFormat(rfc: string): { valid: boolean; tipo: 'fisica' | 'moral' } {
    const rfcFisica = /^[A-Z]{4}[0-9]{6}[A-Z0-9]{3}$/;
    const rfcMoral = /^[A-Z]{3}[0-9]{6}[A-Z0-9]{3}$/;
    if (rfcFisica.test(rfc)) return { valid: true, tipo: 'fisica' };
    if (rfcMoral.test(rfc)) return { valid: true, tipo: 'moral' };
    return { valid: false, tipo: 'fisica' };
  }

  private extractCURPComponents(curp: string) {
    const year = parseInt(curp.substring(4, 6));
    const month = parseInt(curp.substring(6, 8));
    const day = parseInt(curp.substring(8, 10));
    const fullYear = year > 30 ? 1900 + year : 2000 + year;
    const sexo = curp[10] === 'H' ? 'Hombre' : 'Mujer';
    const entidadCode = curp.substring(11, 13);
    const entidad = entidadCodes[entidadCode] || 'Desconocida';

    return {
      nombre: 'Consultado via API RENAPO',
      apellido_paterno: 'Consultado via API RENAPO',
      apellido_materno: 'Consultado via API RENAPO',
      fecha_nacimiento: `${fullYear}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
      sexo,
      entidad_federativa: entidad,
    };
  }

  protected async simulate<T>(endpoint: string, startTime: number): Promise<ProviderResponse<T>> {
    return {
      success: false,
      data: null,
      error: 'Simulation not available for this endpoint',
      meta: { provider: 'mexico-kyc', source: endpoint, response_time_ms: Date.now() - startTime, cached: false, simulated: true },
    };
  }
}
