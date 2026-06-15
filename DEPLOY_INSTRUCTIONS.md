# 🛡️ SynkData Identity Intelligence Platform

Plataforma de Verificación de Identidad, Background Checks, Compliance e Inteligencia de Riesgo para México y Latinoamérica.

---

## 📋 Requisitos Previos

- **Node.js** 18+ 
- **Bun** 1.0+ (recomendado) o npm/yarn
- **Sistema operativo**: Linux, macOS o Windows

---

## 🚀 Instrucciones de Despliegue

### 1. Descomprimir el proyecto

```bash
unzip synkdata-platform.zip
cd synkdata-platform
```

### 2. Instalar dependencias

```bash
bun install
# o alternativamente: npm install
```

### 3. Configurar base de datos (opcional)

El proyecto usa Prisma con SQLite por defecto. Para inicializar:

```bash
bun run db:push
```

### 4. Ejecutar en modo desarrollo

```bash
bun run dev
```

La plataforma estará disponible en: **http://localhost:3000**

### 5. Build para producción

```bash
bun run build
bun run start
```

---

## 🏗️ Estructura del Proyecto

```
synkdata-platform/
├── src/
│   ├── app/
│   │   ├── page.tsx                          # Página principal
│   │   ├── layout.tsx                        # Layout raíz
│   │   ├── globals.css                       # Tema cybersecurity
│   │   └── api/
│   │       ├── renapo/route.ts               # API RENAPO (CURP)
│   │       ├── sat/route.ts                  # API SAT (RFC)
│   │       ├── imss/route.ts                 # API IMSS (NSS)
│   │       └── rnd/route.ts                  # API RND (Detenciones)
│   ├── components/
│   │   ├── platform/
│   │   │   ├── Sidebar.tsx                   # Navegación lateral
│   │   │   ├── Dashboard.tsx                 # Dashboard ejecutivo con video hero
│   │   │   ├── IdentityVerification.tsx      # Verificación CURP/RFC
│   │   │   ├── GovernmentIntelligence.tsx    # Inteligencia gubernamental (APIs)
│   │   │   ├── ComplianceIntelligence.tsx    # Screening compliance
│   │   │   ├── DigitalIdentity.tsx           # Email/Phone/Username Intel
│   │   │   ├── DigitalFootprint.tsx          # Huella digital
│   │   │   ├── RelationshipIntelligence.tsx  # Knowledge Graph
│   │   │   ├── IdentityCorrelation.tsx       # Motor de correlación
│   │   │   ├── RiskIntelligence.tsx          # Trust/Risk Score
│   │   │   ├── AIInvestigation.tsx           # Reportes IA
│   │   │   ├── AnalyticsDashboard.tsx        # Métricas y tendencias
│   │   │   └── APIDocumentation.tsx          # Documentación API
│   │   ├── animations/
│   │   │   ├── BackgroundEffects.tsx         # Grid + Partículas animadas
│   │   │   └── MotionComponents.tsx          # FadeIn, GlowCard, PulseRing, etc.
│   │   └── ui/                               # Componentes shadcn/ui
│   └── lib/
│       ├── types.ts                          # Tipos TypeScript
│       ├── mock-data.ts                      # Datos de simulación
│       └── store.ts                          # Estado Zustand
├── prisma/
│   └── schema.prisma                         # Schema de base de datos
├── public/                                   # Assets estáticos
├── package.json
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 📡 APIs Disponibles

### RENAPO - Validación CURP
```bash
curl -X POST http://localhost:3000/api/renapo \
  -H "Content-Type: application/json" \
  -d '{"curp": "GOMR850315HDFRPN09"}'
```

### SAT - Validación RFC
```bash
curl -X POST http://localhost:3000/api/sat \
  -H "Content-Type: application/json" \
  -d '{"rfc": "GORR850315S47"}'
```

### IMSS - Verificación Seguridad Social
```bash
curl -X POST http://localhost:3000/api/imss \
  -H "Content-Type: application/json" \
  -d '{"nss": "39015853157", "curp": "GOMR850315HDFRPN09"}'
```

### RND - Registro Nacional de Detenciones
```bash
curl -X POST http://localhost:3000/api/rnd \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Roberto Gomez Rodriguez", "curp": "GOMR850315HDFRPN09"}'
```

---

## 🔌 Conexión a APIs Reales de Gobierno

Las APIs actualmente retornan datos simulados con estructura real. Para conectar a los servicios gubernamentales de producción:

### RENAPO
Editar `src/app/api/renapo/route.ts` y reemplazar la sección de simulación con:
```typescript
const response = await fetch('https://api.renapo.gob.mx/curp/' + curpUpper, {
  headers: { 'Authorization': 'Bearer YOUR_TOKEN' }
});
const data = await response.json();
```

### SAT
Editar `src/app/api/sat/route.ts` con las credenciales del Servicio de Administración Tributaria.

### IMSS
Editar `src/app/api/imss/route.ts`. Requiere autorización especial según el marco legal aplicable.

### RND
Editar `src/app/api/rnd/route.ts` con las credenciales del Registro Nacional de Detenciones.

---

## 🐳 Despliegue con Docker (Recomendado para Producción)

### Dockerfile

```dockerfile
FROM node:18-alpine AS base

FROM base AS deps
WORKDIR /app
COPY package.json bun.lockb ./
RUN npm install -g bun && bun install --frozen-lockfile

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm install -g bun && bun run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT=3000
CMD ["node", "server.js"]
```

### Construir y ejecutar

```bash
docker build -t synkdata-platform .
docker run -p 3000:3000 synkdata-platform
```

---

## ☁️ Despliegue en Vercel

```bash
npm install -g vercel
vercel --prod
```

Configurar variables de entorno en Vercel Dashboard si se conectan APIs reales.

---

## ☁️ Despliegue en AWS / GCP / Azure

1. Build del proyecto: `bun run build`
2. Desplegar el contenido de `.next/standalone` + `public/` + `.next/static/`
3. Configurar el puerto 3000
4. Usar un reverse proxy (nginx) para SSL y dominio

### Ejemplo con nginx

```nginx
server {
    listen 80;
    server_name synkdata.tudominio.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 🎨 Personalización del Tema

Los colores del tema se configuran en `src/app/globals.css`:

```css
:root {
  --background: #0B1120;       /* Fondo principal */
  --primary: #00D4FF;          /* Acento cyan */
  --card: #111827;             /* Fondo de tarjetas */
  --border: #1E293B;           /* Bordes */
}
```

---

## 🛠️ Stack Tecnológico

| Tecnología | Versión | Uso |
|------------|---------|-----|
| Next.js | 16 | Framework React con App Router |
| TypeScript | 5 | Tipado estático |
| Tailwind CSS | 4 | Estilos utility-first |
| shadcn/ui | Latest | Componentes UI |
| Framer Motion | 12 | Animaciones |
| Recharts | 2 | Gráficos y visualizaciones |
| Zustand | 5 | Estado del cliente |
| Prisma | 6 | ORM de base de datos |
| Lucide React | Latest | Iconografía |

---

## 📝 Licencia

Propiedad de SynkData. Todos los derechos reservados.
