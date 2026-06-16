import { env } from '@/config/env';
import { BaseProvider, ProviderConfig, ProviderResponse, createSimulatedResponse } from './base';

// ============ CONFIG ============
interface BiometricsConfig extends ProviderConfig {
  apiKey: string;
  ocrEnabled: boolean;
}

// ============ RESPONSE TYPES ============
interface LivenessResult {
  live: boolean;
  confidence: number;
  quality: 'high' | 'medium' | 'low';
  checks: {
    blink_detected: boolean;
    head_movement: boolean;
    texture_analysis: boolean;
    depth_analysis: boolean;
  };
  provider: string;
}

interface FaceMatchResult {
  match: boolean;
  confidence: number;
  distance: number;
  threshold: number;
  provider: string;
}

interface OCRDocumentResult {
  success: boolean;
  document_type: 'ine' | 'pasaporte' | 'licencia' | 'otro';
  extracted_data: {
    nombre?: string;
    apellido_paterno?: string;
    apellido_materno?: string;
    fecha_nacimiento?: string;
    curp?: string;
    rfc?: string;
    clave_elector?: string;
    numero_documento?: string;
    vigencia?: string;
  };
  confidence: number;
  provider: string;
  warnings: string[];
}

// ============ SIMULATED DATA ============
const mockLiveness: LivenessResult = {
  live: true,
  confidence: 0.97,
  quality: 'high',
  checks: {
    blink_detected: true,
    head_movement: true,
    texture_analysis: true,
    depth_analysis: true,
  },
  provider: env.biometrics.provider || 'incode',
};

const mockFaceMatch: FaceMatchResult = {
  match: true,
  confidence: 0.94,
  distance: 0.06,
  threshold: 0.80,
  provider: env.biometrics.provider || 'incode',
};

const mockOCR: OCRDocumentResult = {
  success: true,
  document_type: 'ine',
  extracted_data: {
    nombre: 'Roberto',
    apellido_paterno: 'Gomez',
    apellido_materno: 'Rodriguez',
    fecha_nacimiento: '1985-03-15',
    curp: 'GOMR850315HDFRPN09',
    rfc: 'GORR850315S47',
    clave_elector: 'CRGROB850315M700',
    vigencia: '2028-01-15',
  },
  confidence: 0.95,
  provider: env.biometrics.provider || 'incode',
  warnings: [],
};

// ============ PROVIDER ============
export class BiometricsProvider extends BaseProvider<BiometricsConfig> {
  constructor() {
    const apiKey = env.biometrics.apiKey;
    super({
      name: 'Biometrics',
      provider: env.biometrics.provider || 'incode',
      baseUrl: '',
      apiKey,
      ocrEnabled: env.biometrics.ocrEnabled,
      isConfigured: !!apiKey,
    });
  }

  protected async simulate<T>(endpoint: string, startTime: number): Promise<ProviderResponse<T>> {
    if (endpoint.includes('liveness') || endpoint.includes('verify-liveness')) {
      return createSimulatedResponse(mockLiveness as unknown as T, this.config.provider, 'Biometrics-Liveness', startTime);
    }
    if (endpoint.includes('face-match') || endpoint.includes('face/match')) {
      return createSimulatedResponse(mockFaceMatch as unknown as T, this.config.provider, 'Biometrics-FaceMatch', startTime);
    }
    if (endpoint.includes('ocr') || endpoint.includes('document')) {
      return createSimulatedResponse(mockOCR as unknown as T, this.config.provider, 'Biometrics-OCR', startTime);
    }
    return createSimulatedResponse(null as T, this.config.provider, 'Biometrics', startTime);
  }

  // ---- Verify Liveness ----
  // All biometric methods return simulated responses (roadmap feature)
  async verifyLiveness(imageData: string): Promise<ProviderResponse<LivenessResult>> {
    const startTime = Date.now();

    if (!this.config.isConfigured) {
      return this.simulate<LivenessResult>('liveness', startTime);
    }

    try {
      return await this.makeRequest<LivenessResult>(
        `${this.config.baseUrl}/api/v1/verify-liveness`,
        {
          method: 'POST',
          body: JSON.stringify({ image: imageData }),
          headers: { 'X-API-Key': this.config.apiKey },
        }
      );
    } catch {
      return createSimulatedResponse(mockLiveness, this.config.provider, 'Biometrics-Liveness', startTime);
    }
  }

  // ---- Face Match ----
  async faceMatch(image1: string, image2: string): Promise<ProviderResponse<FaceMatchResult>> {
    const startTime = Date.now();

    if (!this.config.isConfigured) {
      return this.simulate<FaceMatchResult>('face-match', startTime);
    }

    try {
      return await this.makeRequest<FaceMatchResult>(
        `${this.config.baseUrl}/api/v1/face-match`,
        {
          method: 'POST',
          body: JSON.stringify({ image1, image2 }),
          headers: { 'X-API-Key': this.config.apiKey },
        }
      );
    } catch {
      return createSimulatedResponse(mockFaceMatch, this.config.provider, 'Biometrics-FaceMatch', startTime);
    }
  }

  // ---- OCR Document ----
  async ocrDocument(documentImage: string): Promise<ProviderResponse<OCRDocumentResult>> {
    const startTime = Date.now();

    if (!this.config.isConfigured || !this.config.ocrEnabled) {
      return this.simulate<OCRDocumentResult>('ocr', startTime);
    }

    try {
      return await this.makeRequest<OCRDocumentResult>(
        `${this.config.baseUrl}/api/v1/ocr`,
        {
          method: 'POST',
          body: JSON.stringify({ image: documentImage }),
          headers: { 'X-API-Key': this.config.apiKey },
        }
      );
    } catch {
      return createSimulatedResponse(mockOCR, this.config.provider, 'Biometrics-OCR', startTime);
    }
  }
}
