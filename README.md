<p align="center">
  <img src="https://img.shields.io/badge/SynkData-Identity%20Intelligence-00D4FF?style=for-the-badge&labelColor=0B1120" alt="SynkData" />
  <img src="https://img.shields.io/badge/Next.js-16-000?style=for-the-badge&logo=nextdotjs" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
</p>

<h1 align="center">SynkData KYC — Identity Intelligence Platform</h1>

<p align="center">
  Plataforma modular de inteligencia de identidad para verificación KYC/AML,<br/>
  screening de cumplimiento, análisis OSINT y gestión de riesgo.
</p>

---

## Tabla de Contenidos

- [Arquitectura](#arquitectura)
- [Módulos](#módulos)
- [Proveedores Configurados](#proveedores-configurados)
- [Requisitos](#requisitos)
- [Instalación Rápida](#instalación-rápida)
- [Configuración de API Keys](#configuración-de-api-keys)
- [Despliegue en Producción](#despliegue-en-producción)
  - [Railway](#railway)
  - [Render](#render)
  - [Fly.io](#flyio)
  - [Vercel](#vercel)
  - [Docker](#docker--docker-compose)
- [Arquitectura Modular](#arquitectura-modular)
- [Agregar un Nuevo Módulo](#agregar-un-nuevo-módulo)
- [Agregar un Nuevo Proveedor](#agregar-un-nuevo-proveedor)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Variables de Entorno](#variables-de-entorno)
- [API Endpoints](#api-endpoints)
- [Solución de Problemas](#solución-de-problemas)

---

## Arquitectura

```
┌──────────────────────────────────────────────────────────────┐
│                    SYNKDATA PLATFORM                         │
│                                                              │
│  ┌─────────┐  ┌──────────┐  ┌───────────┐  ┌────────────┐  │
│  │ Dashboard│  │ Identity │  │Government │  │ Compliance │  │
│  │         │  │ Verif.   │  │ Intel.    │  │ Intel.     │  │
│  └─────────┘  └──────────┘  └───────────┘  └────────────┘  │
│                                                              │
│  ┌─────────┐  ┌──────────┐  ┌───────────┐  ┌────────────┐  │
│  │ Digital │  │ Digital  │  │Relationship│  │ Identity   │  │
│  │ Identity│  │ Footprint│  │ Intel.    │  │ Correlation│  │
│  └─────────┘  └──────────┘  └───────────┘  └────────────┘  │
│                                                              │
│  ┌─────────┐  ┌──────────┐  ┌───────────┐                  │
│  │ Risk    │  │ AI Invest│  │ Analytics │                  │
│  │ Intel.  │  │ Engine   │  │ Dashboard │                  │
│  └─────────┘  └──────────┘  └───────────┘                  │
│                                                              │
│  ┌──────────────────────────────────────────────────────────┐│
│  │              PROVIDER REGISTRY (config/providers)        ││
│  │  MexicoKYC · OpenSanctions · Hunter · NumVerify · Neo4j ││
│  │  OpenAI · HIBP · OSINT · Biometrics · MexicoCompliance  ││
│  └──────────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────────┘
```

---

## Módulos

| # | Módulo | Descripción | Proveedor Principal |
|---|--------|-------------|---------------------|
| 1 | **Dashboard** | Panel ejecutivo con métricas y tendencias | Interno |
| 2 | **Identity Verification** | Validación de CURP y RFC | Mexico KYC Provider |
| 3 | **Government Intelligence** | RENAPO, SAT, IMSS, RND | Mexico KYC Provider |
| 4 | **Compliance Intelligence** | Screening global y listas mexicanas | OpenSanctions |
| 5 | **Digital Identity** | Inteligencia de email, teléfono, username | Hunter / NumVerify |
| 6 | **Digital Footprint** | Descubrimiento social OSINT | OSINT Tools |
| 7 | **Relationship Intelligence** | Grafo de conocimiento de entidades | Neo4j |
| 8 | **Identity Correlation** | Puntuación de confianza de identidad | Interno + Fuzzy |
| 9 | **Risk Intelligence** | Scoring de riesgo/trust con recomendaciones | Interno + OpenAI |
| 10 | **AI Investigation** | Reportes de investigación generados por IA | OpenAI |
| 11 | **Analytics Dashboard** | Métricas avanzadas y tendencias | Interno |
| 12 | **API Documentation** | Documentación interactiva de endpoints | Interno |

---

## Proveedores Configurados

| Proveedor | Servicio | Variable de Entorno | Estado |
|-----------|----------|---------------------|--------|
| **Mati / Signzy / Truora** | KYC México (RENAPO, SAT, IMSS, RND) | `MEXICO_KYC_API_KEY` | Requiere API Key |
| **Incode / Facephi** | Biometría facial y OCR | `BIOMETRICS_API_KEY` | Requiere API Key |
| **OpenSanctions** | Screening de sanciones global | `OPENSANCTIONS_API_KEY` | ✅ Configurado |
| **Hunter.io** | Verificación de email | `HUNTER_API_KEY` | ✅ Configurado |
| **NumVerify** | Validación de teléfono | `NUMVERIFY_API_KEY` | ✅ Configurado |
| **Neo4j** | Grafo de relaciones | `NEO4J_URI` / `NEO4J_PASSWORD` | Requiere instancia |
| **OpenAI** | Motor de investigación IA | `AI_INVESTIGATION_API_KEY` | Requiere API Key |
| **HIBP** | Brechas de contraseñas | `HIBP_API_KEY` | Requiere API Key |
| **APILayer** | Listas de cumplimiento México | `MEXICO_COMPLIANCE_API_KEY` | Requiere API Key |

---

## Requisitos

- **Node.js** 18+ o **Bun** 1.0+
- **npm**, **yarn** o **bun** como gestor de paquetes
- (Opcional) **Docker** + **Docker Compose** para servicios dependientes
- (Opcional) **Neo4j** 5+ para Relationship Intelligence
- (Opcional) **Redis** 7+ para caché y rate limiting

---

## Instalación Rápida

```bash
# 1. Descomprimir el proyecto
unzip kyc_yadentrio.zip
cd kyc_yadentrio

# 2. Instalar dependencias
npm install
# o con bun: bun install

# 3. Copiar y configurar variables de entorno
cp .env.local.example .env.local
# Editar .env.local con tus API keys reales

# 4. Generar Prisma Client
npx prisma generate

# 5. Iniciar en modo desarrollo
npm run dev

# 6. Abrir en el navegador
# http://localhost:3000
```

---

## Configuración de API Keys

Todas las API keys se configuran en el archivo `.env.local`. El proyecto ya incluye un archivo `.env.local.example` con todas las variables documentadas.

```bash
# Copiar el template
cp .env.local.example .env.local

# Editar con tus claves reales
nano .env.local   # o usa tu editor preferido
```

### Variables Mínimas para Funcionar

Para que la plataforma funcione con datos de demostración, solo necesitas:

```env
ENVIRONMENT=development
PORT=8000
DATABASE_URL=file:./dev.db
JWT_SECRET_KEY=cualquier_secreto_para_dev
```

### Variables para Funcionalidad Completa

Para activar todos los proveedores reales, configura las siguientes keys:

```env
# Mexico KYC (RENAPO, SAT, IMSS, RND)
MEXICO_KYC_PROVIDER=Mati
MEXICO_KYC_API_KEY=tu_api_key_aqui
MEXICO_KYC_BASE_URL=https://api.mati.io

# Screening Global
OPENSANCTIONS_API_KEY=tu_api_key_aqui

# Inteligencia de Email y Teléfono
HUNTER_API_KEY=tu_api_key_aqui
NUMVERIFY_API_KEY=tu_api_key_aqui

# Grafo de Relaciones
NEO4J_URI=bolt://localhost:7687
NEO4J_USERNAME=neo4j
NEO4J_PASSWORD=tu_password

# Motor de IA
AI_INVESTIGATION_API_KEY=tu_openai_key
AI_INVESTIGATION_MODEL=gpt-4o-mini
```

> **Nota**: Los módulos sin API key configurada funcionan en modo demo con datos simulados. No se rompen ni causan errores.

---

## Despliegue en Producción

### Railway

Railway detecta automáticamente el `Dockerfile` o usa Nixpacks para construir.

```bash
# Opción 1: Conectar repositorio de GitHub
# 1. Ir a https://railway.app
# 2. "New Project" → "Deploy from GitHub repo"
# 3. Seleccionar el repositorio
# 4. Railway detecta Next.js y construye automáticamente

# Opción 2: Usando Railway CLI
npm install -g @railway/cli
railway login
railway init
railway up

# Configurar variables de entorno
railway variables set OPENSANCTIONS_API_KEY=tu_key
railway variables set HUNTER_API_KEY=tu_key
railway variables set NUMVERIFY_API_KEY=tu_key
# ... (todas las variables necesarias)

# Desplegar
railway up
```

El proyecto ya incluye `railway.json` con la configuración optimizada.

---

### Render

```bash
# 1. Ir a https://render.com
# 2. "New" → "Web Service"
# 3. Conectar repositorio de GitHub
# 4. Configurar:
#    - Build Command: npm install && npx prisma generate && npm run build
#    - Start Command: node server.js
#    - Environment: Node
# 5. Agregar variables de entorno en el panel de Render
```

El proyecto ya incluye `render.yaml` con la configuración completa. Puedes usar **Blueprint** en Render para que lea este archivo automáticamente.

---

### Fly.io

```bash
# 1. Instalar Fly CLI
curl -L https://fly.io/install.sh | sh

# 2. Autenticarse
fly auth login

# 3. Lanzar la aplicación (fly.toml ya está configurado)
fly launch

# 4. Configurar secrets (variables de entorno)
fly secrets set OPENSANCTIONS_API_KEY=tu_key
fly secrets set HUNTER_API_KEY=tu_key
fly secrets set NUMVERIFY_API_KEY=tu_key
fly secrets set JWT_SECRET_KEY=un_secreto_seguro
# ... (todas las variables necesarias)

# 5. Desplegar
fly deploy
```

---

### Vercel

```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Desplegar
vercel

# 3. Configurar variables de entorno
vercel env add OPENSANCTIONS_API_KEY
vercel env add HUNTER_API_KEY
vercel env add NUMVERIFY_API_KEY
# ... etc.

# 4. Desplegar a producción
vercel --prod
```

> **Nota para Vercel**: Cambiar `output: "standalone"` por `output: undefined` en `next.config.ts` ya que Vercel maneja el build de forma diferente.

---

### Docker + Docker Compose

```bash
# Construir y levantar todos los servicios (app + Neo4j + Redis)
docker compose up -d

# Ver logs
docker compose logs -f app

# Detener
docker compose down

# Reconstruir después de cambios
docker compose up -d --build
```

---

## Arquitectura Modular

La plataforma está diseñada con una arquitectura modular que permite agregar módulos y proveedores sin afectar el resto del sistema.

### Patrón Provider Registry

Cada proveedor de API es un archivo independiente en `src/config/providers/`:

```
src/config/providers/
├── base.ts              ← Clase base abstracta
├── index.ts             ← Registry que exporta todos los providers
├── mexico-kyc.ts        ← Proveedor KYC México (RENAPO/SAT/IMSS/RND)
├── biometrics.ts        ← Incode/Facephi
├── open-sanctions.ts    ← Screening global
├── hunter.ts            ← Verificación de email
├── numverify.ts         ← Validación de teléfono
├── hibp.ts              ← Brechas de contraseñas
├── neo4j.ts             ← Knowledge Graph
├── openai.ts            ← Motor de IA
├── osint.ts             ← Herramientas OSINT
└── mexico-compliance.ts ← Listas de cumplimiento México
```

Cada proveedor:
- Lee su API key desde `process.env`
- Tiene un método `isConfigured()` que indica si está listo
- Tiene un método `getStatus()` que muestra su estado
- Se registra automáticamente en el provider registry

### Patrón Module Registry

Los módulos se registran en `src/config/modules/index.ts`:

```
src/config/modules/
└── index.ts             ← Registro central de módulos
```

Cada módulo se define con:
- `id` — Identificador único
- `name` — Nombre de visualización
- `icon` — Icono de Lucide
- `component` — Componente React lazy-loaded
- `providers` — Lista de providers que usa
- `category` — Categoría para agrupar en sidebar

---

## Agregar un Nuevo Módulo

1. Crear el componente en `src/components/platform/NuevoModulo.tsx`
2. Registrar el módulo en `src/config/modules/index.ts`:

```typescript
import { lazy } from 'react';
import { YourIcon } from 'lucide-react';

export const moduleRegistry = [
  // ... módulos existentes
  {
    id: 'nuevo-modulo',
    name: 'Nuevo Módulo',
    icon: YourIcon,
    component: lazy(() => import('@/components/platform/NuevoModulo')),
    providers: ['nuevo-provider'],
    category: 'intelligence',
  },
];
```

3. Si el módulo necesita un API route, crear `src/app/api/nuevo-modulo/route.ts`
4. ¡Listo! El módulo aparecerá automáticamente en el sidebar y en el dashboard.

---

## Agregar un Nuevo Proveedor

1. Crear el provider en `src/config/providers/nuevo-provider.ts`:

```typescript
import { BaseProvider } from './base';

export class NuevoProvider extends BaseProvider {
  id = 'nuevo-provider';
  name = 'Nuevo Proveedor';
  
  apiKey = process.env.NUEVO_PROVIDER_API_KEY || '';
  baseUrl = process.env.NUEVO_PROVIDER_BASE_URL || 'https://api.nuevo.com';
  
  async makeRequest(endpoint: string, data: any) {
    if (!this.isConfigured()) {
      return this.getMockResponse(endpoint, data);
    }
    
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    return response.json();
  }
  
  private getMockResponse(endpoint: string, data: any) {
    // Retornar datos de demostración cuando no hay API key
    return { status: 'demo', data: {} };
  }
}

export const nuevoProvider = new NuevoProvider();
```

2. Registrar en `src/config/providers/index.ts`:

```typescript
export { nuevoProvider } from './nuevo-provider';
```

3. Agregar las variables de entorno en `.env.local`:

```env
NUEVO_PROVIDER_API_KEY=tu_api_key
NUEVO_PROVIDER_BASE_URL=https://api.nuevo.com
```

4. Usar en cualquier módulo o API route:

```typescript
import { nuevoProvider } from '@/config/providers';

const result = await nuevoProvider.makeRequest('/endpoint', payload);
```

---

## Estructura del Proyecto

```
kyc_yadentrio/
├── .env.local                    # API keys (NO subir a Git)
├── .env.local.example            # Template de variables de entorno
├── .dockerignore                 # Archivos excluidos de Docker
├── Dockerfile                    # Imagen Docker optimizada
├── docker-compose.yml            # Neo4j + Redis + App
├── railway.json                  # Configuración Railway
├── render.yaml                   # Configuración Render Blueprint
├── fly.toml                      # Configuración Fly.io
├── Procfile                      # Procfile para Heroku/Railway
├── package.json                  # Dependencias y scripts
├── next.config.ts                # Configuración Next.js (standalone output)
├── tsconfig.json                 # Configuración TypeScript
├── tailwind.config.ts            # Tema oscuro personalizado
├── postcss.config.mjs            # PostCSS con Tailwind
├── prisma/
│   └── schema.prisma             # Esquema de base de datos
├── public/
│   ├── logo.svg                  # Logo de la plataforma
│   └── robots.txt                # SEO
└── src/
    ├── app/
    │   ├── globals.css           # Estilos globales (tema oscuro cyber)
    │   ├── layout.tsx            # Layout raíz
    │   ├── page.tsx              # Página principal (renderiza módulos)
    │   └── api/                  # API Routes
    │       ├── renapo/route.ts   # RENAPO CURP validation
    │       ├── sat/route.ts      # SAT RFC validation
    │       ├── imss/route.ts     # IMSS NSS verification
    │       ├── rnd/route.ts      # RND detentions check
    │       ├── screening/route.ts # Compliance screening
    │       ├── email-intel/route.ts  # Email intelligence
    │       ├── phone-intel/route.ts  # Phone intelligence
    │       ├── investigate/route.ts  # AI investigation
    │       └── provider-status/route.ts # Provider health
    ├── config/
    │   ├── env.ts                # Validación de variables de entorno
    │   ├── modules/
    │   │   └── index.ts          # Registro de módulos
    │   └── providers/            # Proveedores de API
    │       ├── base.ts           # Clase base abstracta
    │       ├── index.ts          # Registry de providers
    │       ├── mexico-kyc.ts     # RENAPO/SAT/IMSS/RND
    │       ├── biometrics.ts     # Incode/Facephi
    │       ├── open-sanctions.ts # OpenSanctions
    │       ├── hunter.ts         # Hunter.io
    │       ├── numverify.ts      # NumVerify
    │       ├── hibp.ts           # HaveIBeenPwned
    │       ├── neo4j.ts          # Knowledge Graph
    │       ├── openai.ts         # OpenAI GPT
    │       ├── osint.ts          # Sherlock/Maigret
    │       └── mexico-compliance.ts # Listas México
    ├── hooks/
    │   ├── useApiCall.ts         # Hook genérico para llamadas API
    │   ├── useProviderStatus.ts  # Estado de providers
    │   ├── useModuleNavigation.ts # Navegación entre módulos
    │   ├── use-mobile.ts         # Detección de móvil
    │   └── use-toast.ts          # Notificaciones toast
    ├── lib/
    │   ├── types.ts              # Interfaces TypeScript
    │   ├── mock-data.ts          # Datos de demostración
    │   ├── store.ts              # Zustand store
    │   ├── db.ts                 # Prisma client
    │   └── utils.ts              # Utilidades generales
    └── components/
        ├── animations/
        │   ├── BackgroundEffects.tsx  # Grid + Partículas canvas
        │   └── MotionComponents.tsx   # FadeIn, GlowCard, etc.
        ├── platform/              # Módulos de la plataforma
        │   ├── Dashboard.tsx
        │   ├── IdentityVerification.tsx
        │   ├── GovernmentIntelligence.tsx
        │   ├── ComplianceIntelligence.tsx
        │   ├── DigitalIdentity.tsx
        │   ├── DigitalFootprint.tsx
        │   ├── RelationshipIntelligence.tsx
        │   ├── IdentityCorrelation.tsx
        │   ├── RiskIntelligence.tsx
        │   ├── AIInvestigation.tsx
        │   ├── AnalyticsDashboard.tsx
        │   ├── APIDocumentation.tsx
        │   └── Sidebar.tsx
        └── ui/                    # shadcn/ui components
            ├── button.tsx
            ├── card.tsx
            ├── tabs.tsx
            └── ... (40+ componentes)
```

---

## Variables de Entorno

### Referencia Completa

| Variable | Descripción | Requerida | Default |
|----------|-------------|-----------|---------|
| `ENVIRONMENT` | Ambiente (development/production) | No | development |
| `PORT` | Puerto del servidor | No | 3000 |
| `DATABASE_URL` | URL de base de datos SQLite | No | file:./dev.db |
| `FUZZY_THRESHOLD` | Umbral de coincidencia fuzzy | No | 82 |
| `MEXICO_KYC_PROVIDER` | Proveedor KYC (Mati/Signzy/Truora) | No | — |
| `MEXICO_KYC_API_KEY` | API Key del proveedor KYC | No | — |
| `MEXICO_KYC_BASE_URL` | URL base del proveedor KYC | No | — |
| `ENDPOINT_RENAPO_CURP` | Endpoint RENAPO CURP | No | /mx/renapo/curp |
| `ENDPOINT_SAT_RFC` | Endpoint SAT RFC | No | /mx/sat/rfc |
| `ENDPOINT_SAT_CSF` | Endpoint SAT Constancia | No | /mx/sat/constancia |
| `ENDPOINT_IMSS_NSS` | Endpoint IMSS NSS | No | /mx/imss/nss |
| `ENDPOINT_RND_DETENCIONES` | Endpoint RND Detenciones | No | /mx/sspc/rnd |
| `BIOMETRICS_PROVIDER` | Proveedor de biometría | No | — |
| `BIOMETRICS_API_KEY` | API Key de biometría | No | — |
| `OPENSANCTIONS_API_KEY` | API Key OpenSanctions | No | — |
| `OPENSANCTIONS_BASE_URL` | URL base OpenSanctions | No | https://opensanctions.org |
| `HUNTER_API_KEY` | API Key Hunter.io | No | — |
| `NUMVERIFY_API_KEY` | API Key NumVerify | No | — |
| `HIBP_API_KEY` | API Key HaveIBeenPwned | No | — |
| `NEO4J_URI` | URI de conexión Neo4j | No | bolt://localhost:7687 |
| `NEO4J_USERNAME` | Usuario Neo4j | No | neo4j |
| `NEO4J_PASSWORD` | Password Neo4j | No | — |
| `NEO4J_DATABASE` | Base de datos Neo4j | No | synkdata_graph |
| `AI_INVESTIGATION_PROVIDER` | Proveedor de IA | No | openai |
| `AI_INVESTIGATION_MODEL` | Modelo de IA | No | gpt-4o-mini |
| `AI_INVESTIGATION_API_KEY` | API Key OpenAI | No | — |
| `JWT_SECRET_KEY` | Secreto para JWT | **Sí** | — |
| `REDIS_URL` | URL de conexión Redis | No | redis://localhost:6379/0 |
| `SMTP_HOST` | Host SMTP para notificaciones | No | — |
| `SMTP_PORT` | Puerto SMTP | No | 587 |
| `SENTRY_DSN` | DSN de Sentry para monitoreo | No | — |

---

## API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/api/renapo` | Validación de CURP contra RENAPO |
| `POST` | `/api/sat` | Validación de RFC contra SAT |
| `POST` | `/api/imss` | Verificación de NSS contra IMSS |
| `POST` | `/api/rnd` | Búsqueda en Registro Nacional de Detenciones |
| `POST` | `/api/screening` | Screening de cumplimiento global |
| `POST` | `/api/email-intel` | Inteligencia de email (Hunter) |
| `POST` | `/api/phone-intel` | Inteligencia de teléfono (NumVerify) |
| `POST` | `/api/investigate` | Generación de reporte IA (OpenAI) |
| `GET` | `/api/provider-status` | Estado de todos los providers |

---

## Solución de Problemas

### La aplicación no inicia

```bash
# Verificar que las dependencias están instaladas
npm install

# Verificar que Prisma Client está generado
npx prisma generate

# Limpiar cache y reconstruir
rm -rf .next && npm run build
```

### Un módulo muestra "modo demo"

Esto es normal cuando no se ha configurado la API key del proveedor correspondiente. Para activar funcionalidad real:

1. Abrir `.env.local`
2. Agregar la API key del proveedor
3. Reiniciar el servidor (`npm run dev`)

### Error de conexión a Neo4j

```bash
# Verificar que Neo4j está corriendo
docker compose up -d neo4j

# Probar la conexión
curl http://localhost:7474
```

### Error de conexión a Redis

```bash
# Verificar que Redis está corriendo
docker compose up -d redis

# Probar la conexión
redis-cli ping
```

### Build falla en Railway/Render

- Verificar que `next.config.ts` tiene `output: "standalone"`
- Verificar que todas las variables de entorno están configuradas en el panel de la plataforma
- Revisar los logs de build para errores de TypeScript

### Despliegue en Vercel

Para Vercel, modificar `next.config.ts`:

```typescript
const nextConfig: NextConfig = {
  // Comentar o eliminar output: "standalone" para Vercel
  // output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};
```

---

## Licencia

Propietario — Todos los derechos reservados.

---

<p align="center">
  Desarrollado con ❤️ por <strong>Yadentrio</strong> · Powered by Next.js + TypeScript
</p>
