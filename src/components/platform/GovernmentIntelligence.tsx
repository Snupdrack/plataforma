'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Landmark,
  Briefcase,
  Scale,
  Search,
  CheckCircle2,
  XCircle,
  User,
  Calendar,
  MapPin,
  Shield,
  FileText,
  Hash,
  Clock,
  Loader2,
  Zap,
  Globe,
  AlertTriangle,
  Activity,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { FadeInUp, GlowCard, PulseRing } from '@/components/animations/MotionComponents';
import { cn } from '@/lib/utils';

// ── API Response Types ──────────────────────────────────────────────

interface APIMeta {
  source: string;
  response_time_ms: number;
  cached: boolean;
  authorization_required?: boolean;
}

interface RENAPOAPIResponse {
  success: boolean;
  data: {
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
  } | null;
  error?: string;
  meta: APIMeta;
}

interface SATAPIResponse {
  success: boolean;
  data: {
    rfc: string;
    tipo: 'fisica' | 'moral';
    homoclave: string;
    situacion_fiscal: string;
    sat_activo: boolean;
    regimen_fiscal: string;
    fecha_alta?: string;
    obligaciones_fiscales?: string[];
  } | null;
  error?: string;
  meta: APIMeta;
}

interface IMSSAPIResponse {
  success: boolean;
  data: {
    nss: string;
    vigencia: string;
    info_disponible: boolean;
    empleado_en: string[];
    semanas_cotizadas?: number;
    tipo_pension?: string;
  } | null;
  error?: string;
  meta: APIMeta;
}

interface RNDAPIResponse {
  success: boolean;
  data: {
    registro: boolean;
    detenciones: {
      fecha_detencion: string;
      autoridad_responsable: string;
      ubicacion: string;
      delito?: string;
      situacion?: string;
    }[];
    total_registros: number;
  } | null;
  error?: string;
  meta: APIMeta;
}

// ── Shared Sub-components ───────────────────────────────────────────

function StatusBadge({ ok, label }: { ok: boolean; label: string }) {
  return (
    <Badge
      className={cn(
        'text-xs',
        ok
          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
          : 'bg-red-500/10 text-red-400 border-red-500/20'
      )}
      variant="outline"
    >
      {ok ? <CheckCircle2 className="mr-1 h-3 w-3" /> : <XCircle className="mr-1 h-3 w-3" />}
      {label}
    </Badge>
  );
}

function APIConnectionBadge({ apiName, connected }: { apiName: string; connected: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <Badge
        className={cn(
          'text-[10px] font-mono tracking-wide',
          connected
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
            : 'bg-gray-500/10 text-gray-400 border-gray-500/30'
        )}
        variant="outline"
      >
        {connected && <PulseRing color="#10b981" size={6} />}
        {!connected && <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-gray-500" />}
        API {apiName}
      </Badge>
      <Badge
        className={cn(
          'text-[10px]',
          connected
            ? 'bg-emerald-500/5 text-emerald-400/80 border-emerald-500/20'
            : 'bg-yellow-500/5 text-yellow-400/80 border-yellow-500/20'
        )}
        variant="outline"
      >
        {connected ? (
          <>
            <Zap className="mr-1 h-3 w-3" />
            En produccion: Conectado a API
          </>
        ) : (
          <>
            <AlertTriangle className="mr-1 h-3 w-3" />
            Simulacion: Datos de prueba
          </>
        )}
      </Badge>
    </div>
  );
}

function MetaInfo({ meta }: { meta: APIMeta }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border/50 bg-background/30 px-3 py-2">
      <div className="flex items-center gap-1.5">
        <Globe className="h-3 w-3 text-muted-foreground" />
        <span className="text-[10px] text-muted-foreground">Fuente:</span>
        <span className="text-[10px] font-medium text-foreground">{meta.source}</span>
      </div>
      <Separator orientation="vertical" className="h-3 bg-border/50" />
      <div className="flex items-center gap-1.5">
        <Clock className="h-3 w-3 text-muted-foreground" />
        <span className="text-[10px] text-muted-foreground">Respuesta:</span>
        <span className="text-[10px] font-mono font-medium text-emerald-400">{meta.response_time_ms}ms</span>
      </div>
      <Separator orientation="vertical" className="h-3 bg-border/50" />
      <div className="flex items-center gap-1.5">
        <Activity className="h-3 w-3 text-muted-foreground" />
        <Badge
          className={cn(
            'text-[9px] px-1.5 py-0',
            meta.cached ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
          )}
          variant="outline"
        >
          {meta.cached ? 'Cache' : 'Live'}
        </Badge>
      </div>
      {meta.authorization_required && (
        <>
          <Separator orientation="vertical" className="h-3 bg-border/50" />
          <Badge className="text-[9px] px-1.5 py-0 bg-amber-500/10 text-amber-400 border-amber-500/20" variant="outline">
            <Shield className="mr-1 h-2.5 w-2.5" />
            Autorizacion requerida
          </Badge>
        </>
      )}
    </div>
  );
}

function DataField({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string | number | boolean }) {
  const displayValue = typeof value === 'boolean' ? (value ? 'Si' : 'No') : String(value);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-center gap-2.5 rounded-lg border border-border bg-background/50 px-3 py-2.5"
    >
      <Icon className="h-4 w-4 shrink-0 text-primary" />
      <div className="min-w-0">
        <p className="text-[10px] text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium text-foreground">{displayValue}</p>
      </div>
    </motion.div>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      <div className="relative">
        <div className="h-10 w-10 rounded-full border-2 border-emerald-500/20 border-t-emerald-500 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-5 w-5 rounded-full border-2 border-primary/20 border-b-primary animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }} />
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-foreground">Consultando API...</p>
        <p className="text-xs text-muted-foreground mt-0.5">Conectando con el servidor gubernamental</p>
      </div>
    </div>
  );
}

function ErrorDisplay({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3">
      <XCircle className="h-4 w-4 text-red-400 shrink-0" />
      <div>
        <p className="text-sm font-medium text-red-400">Error en la consulta</p>
        <p className="text-xs text-red-400/70 mt-0.5">{message}</p>
      </div>
    </div>
  );
}

// ── RENAPO Results ──────────────────────────────────────────────────

function RENAPOResults({ response }: { response: RENAPOAPIResponse }) {
  if (!response.success || !response.data) {
    return (
      <div className="flex flex-col gap-4">
        <ErrorDisplay message={response.error || 'No se encontraron datos RENAPO'} />
        {response.meta && <MetaInfo meta={response.meta} />}
      </div>
    );
  }

  const d = response.data;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
            <Building2 className="h-4 w-4 text-emerald-400" />
          </div>
          <span className="text-sm font-medium text-foreground">Registro Nacional de Poblacion</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge ok={d.renapo_match} label={d.renapo_match ? 'Match RENAPO' : 'No Match'} />
          <StatusBadge ok={d.formato_valido} label={d.formato_valido ? 'Formato Valido' : 'Formato Invalido'} />
        </div>
      </div>
      <Separator className="bg-border" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <DataField icon={Hash} label="CURP" value={d.curp} />
        <DataField icon={User} label="Nombre" value={d.nombre} />
        <DataField icon={User} label="Apellido Paterno" value={d.apellido_paterno} />
        <DataField icon={User} label="Apellido Materno" value={d.apellido_materno} />
        <DataField icon={Calendar} label="Fecha de Nacimiento" value={d.fecha_nacimiento} />
        <DataField icon={Shield} label="Sexo" value={d.sexo} />
        <DataField icon={MapPin} label="Entidad Federativa" value={d.entidad_federativa} />
        <DataField icon={CheckCircle2} label="Digito Verificador" value={d.digito_verificador} />
      </div>
      {d.inconsistencias && d.inconsistencias.length > 0 && (
        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-medium text-amber-400">Inconsistencias</span>
          </div>
          <ul className="list-disc list-inside text-xs text-amber-400/80 space-y-1">
            {d.inconsistencias.map((inc, i) => (
              <li key={i}>{inc}</li>
            ))}
          </ul>
        </div>
      )}
      <MetaInfo meta={response.meta} />
    </div>
  );
}

// ── SAT Results ─────────────────────────────────────────────────────

function SATResults({ response }: { response: SATAPIResponse }) {
  if (!response.success || !response.data) {
    return (
      <div className="flex flex-col gap-4">
        <ErrorDisplay message={response.error || 'No se encontraron datos SAT'} />
        {response.meta && <MetaInfo meta={response.meta} />}
      </div>
    );
  }

  const d = response.data;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
            <Landmark className="h-4 w-4 text-emerald-400" />
          </div>
          <span className="text-sm font-medium text-foreground">Servicio de Administracion Tributaria</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge ok={d.sat_activo} label={d.sat_activo ? 'Activo SAT' : 'Inactivo'} />
          <Badge className="text-xs bg-primary/10 text-primary border-primary/20" variant="outline">
            {d.tipo === 'fisica' ? 'Persona Fisica' : 'Persona Moral'}
          </Badge>
        </div>
      </div>
      <Separator className="bg-border" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <DataField icon={Hash} label="RFC" value={d.rfc} />
        <DataField icon={Hash} label="Homoclave" value={d.homoclave} />
        <DataField icon={CheckCircle2} label="Situacion Fiscal" value={d.situacion_fiscal} />
        <DataField icon={Briefcase} label="Regimen Fiscal" value={d.regimen_fiscal} />
        {d.fecha_alta && <DataField icon={Calendar} label="Fecha de Alta" value={d.fecha_alta} />}
      </div>
      {d.obligaciones_fiscales && d.obligaciones_fiscales.length > 0 && (
        <div className="rounded-lg border border-border/50 bg-background/30 px-3 py-2">
          <p className="text-[10px] text-muted-foreground mb-1.5">Obligaciones Fiscales</p>
          <div className="flex flex-wrap gap-1.5">
            {d.obligaciones_fiscales.map((ob, i) => (
              <Badge key={i} className="text-[10px] bg-primary/5 text-primary border-primary/20" variant="outline">
                <FileText className="mr-1 h-2.5 w-2.5" />
                {ob}
              </Badge>
            ))}
          </div>
        </div>
      )}
      <MetaInfo meta={response.meta} />
    </div>
  );
}

// ── IMSS Results ────────────────────────────────────────────────────

function IMSSResults({ response }: { response: IMSSAPIResponse }) {
  if (!response.success || !response.data) {
    return (
      <div className="flex flex-col gap-4">
        <ErrorDisplay message={response.error || 'No se encontraron datos IMSS'} />
        {response.meta && <MetaInfo meta={response.meta} />}
      </div>
    );
  }

  const d = response.data;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Briefcase className="h-4 w-4 text-primary" />
          </div>
          <span className="text-sm font-medium text-foreground">Instituto Mexicano del Seguro Social</span>
        </div>
        <StatusBadge ok={d.info_disponible} label={d.info_disponible ? 'Disponible' : 'No Disponible'} />
      </div>
      <Separator className="bg-border" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <DataField icon={Hash} label="NSS" value={d.nss} />
        <DataField icon={Clock} label="Vigencia" value={d.vigencia} />
        <DataField icon={CheckCircle2} label="Info Disponible" value={d.info_disponible ? 'Si' : 'No'} />
        {d.semanas_cotizadas !== undefined && (
          <DataField icon={Calendar} label="Semanas Cotizadas" value={d.semanas_cotizadas} />
        )}
      </div>
      {d.empleado_en && d.empleado_en.length > 0 && (
        <div className="rounded-lg border border-border/50 bg-background/30 px-3 py-2">
          <p className="text-[10px] text-muted-foreground mb-1.5">Empleado en</p>
          <div className="flex flex-wrap gap-1.5">
            {d.empleado_en.map((emp, i) => (
              <Badge key={i} className="text-[10px] bg-emerald-500/5 text-emerald-400 border-emerald-500/20" variant="outline">
                <Building2 className="mr-1 h-2.5 w-2.5" />
                {emp}
              </Badge>
            ))}
          </div>
        </div>
      )}
      <MetaInfo meta={response.meta} />
    </div>
  );
}

// ── RND Results ─────────────────────────────────────────────────────

function RNDResults({ response }: { response: RNDAPIResponse }) {
  if (!response.success || !response.data) {
    return (
      <div className="flex flex-col gap-4">
        <ErrorDisplay message={response.error || 'No se encontraron datos RND'} />
        {response.meta && <MetaInfo meta={response.meta} />}
      </div>
    );
  }

  const d = response.data;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', d.registro ? 'bg-red-500/10' : 'bg-emerald-500/10')}>
            <Scale className={cn('h-4 w-4', d.registro ? 'text-red-400' : 'text-emerald-400')} />
          </div>
          <span className="text-sm font-medium text-foreground">Registro Nacional de Detenciones</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge ok={!d.registro} label={d.registro ? 'Registro Encontrado' : 'Sin Registro'} />
          <Badge className="text-[10px] bg-gray-500/10 text-gray-400 border-gray-500/20" variant="outline">
            Total: {d.total_registros}
          </Badge>
        </div>
      </div>
      <Separator className="bg-border" />
      {d.registro && d.detenciones.length > 0 ? (
        <div className="flex flex-col gap-3">
          {d.detenciones.map((det, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="rounded-lg border border-red-500/20 bg-red-500/5 p-4"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <DataField icon={Calendar} label="Fecha de Detencion" value={det.fecha_detencion} />
                <DataField icon={Shield} label="Autoridad Responsable" value={det.autoridad_responsable} />
                <DataField icon={MapPin} label="Ubicacion" value={det.ubicacion} />
                {det.delito && <DataField icon={AlertTriangle} label="Delito" value={det.delito} />}
                {det.situacion && <DataField icon={FileText} label="Situacion" value={det.situacion} />}
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span className="text-sm text-emerald-400">
            No se encontro registro en el RND
          </span>
        </div>
      )}
      <MetaInfo meta={response.meta} />
    </div>
  );
}

// ── Main Component ──────────────────────────────────────────────────

export default function GovernmentIntelligence() {
  const [searchQuery, setSearchQuery] = useState('');

  // RENAPO state
  const [renapoCurp, setRenapoCurp] = useState('');
  const [renapoLoading, setRenapoLoading] = useState(false);
  const [renapoResult, setRenapoResult] = useState<RENAPOAPIResponse | null>(null);

  // SAT state
  const [satRfc, setSatRfc] = useState('');
  const [satLoading, setSatLoading] = useState(false);
  const [satResult, setSatResult] = useState<SATAPIResponse | null>(null);

  // IMSS state
  const [imssNss, setImssNss] = useState('');
  const [imssCurp, setImssCurp] = useState('');
  const [imssLoading, setImssLoading] = useState(false);
  const [imssResult, setImssResult] = useState<IMSSAPIResponse | null>(null);

  // RND state
  const [rndNombre, setRndNombre] = useState('');
  const [rndCurp, setRndCurp] = useState('');
  const [rndLoading, setRndLoading] = useState(false);
  const [rndResult, setRndResult] = useState<RNDAPIResponse | null>(null);

  // API Handlers
  const handleRenapoQuery = async () => {
    if (!renapoCurp.trim()) return;
    setRenapoLoading(true);
    setRenapoResult(null);
    try {
      const res = await fetch('/api/renapo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ curp: renapoCurp.trim() }),
      });
      const data = await res.json();
      setRenapoResult(data);
    } catch {
      setRenapoResult({
        success: false,
        data: null,
        error: 'Error de conexion con el servidor RENAPO',
        meta: { source: 'RENAPO', response_time_ms: 0, cached: false },
      });
    } finally {
      setRenapoLoading(false);
    }
  };

  const handleSatQuery = async () => {
    if (!satRfc.trim()) return;
    setSatLoading(true);
    setSatResult(null);
    try {
      const res = await fetch('/api/sat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rfc: satRfc.trim() }),
      });
      const data = await res.json();
      setSatResult(data);
    } catch {
      setSatResult({
        success: false,
        data: null,
        error: 'Error de conexion con el servidor SAT',
        meta: { source: 'SAT', response_time_ms: 0, cached: false },
      });
    } finally {
      setSatLoading(false);
    }
  };

  const handleImssQuery = async () => {
    if (!imssNss.trim() && !imssCurp.trim()) return;
    setImssLoading(true);
    setImssResult(null);
    try {
      const res = await fetch('/api/imss', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nss: imssNss.trim(), curp: imssCurp.trim() }),
      });
      const data = await res.json();
      setImssResult(data);
    } catch {
      setImssResult({
        success: false,
        data: null,
        error: 'Error de conexion con el servidor IMSS',
        meta: { source: 'IMSS', response_time_ms: 0, cached: false, authorization_required: true },
      });
    } finally {
      setImssLoading(false);
    }
  };

  const handleRndQuery = async () => {
    if (!rndNombre.trim() && !rndCurp.trim()) return;
    setRndLoading(true);
    setRndResult(null);
    try {
      const res = await fetch('/api/rnd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: rndNombre.trim(), curp: rndCurp.trim() }),
      });
      const data = await res.json();
      setRndResult(data);
    } catch {
      setRndResult({
        success: false,
        data: null,
        error: 'Error de conexion con el servidor RND',
        meta: { source: 'RND', response_time_ms: 0, cached: false },
      });
    } finally {
      setRndLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <FadeInUp>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Government Intelligence</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Consulta de registros gubernamentales: RENAPO, SAT, IMSS, RND
          </p>
        </div>
      </FadeInUp>

      {/* API Status Bar */}
      <FadeInUp delay={0.1}>
        <div className="flex flex-wrap gap-3">
          <APIConnectionBadge apiName="RENAPO" connected={!!renapoResult?.success} />
          <APIConnectionBadge apiName="SAT" connected={!!satResult?.success} />
          <APIConnectionBadge apiName="IMSS" connected={!!imssResult?.success} />
          <APIConnectionBadge apiName="RND" connected={!!rndResult?.success} />
        </div>
      </FadeInUp>

      {/* Search bar */}
      <FadeInUp delay={0.15}>
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por CURP, RFC o NSS..."
            className="pl-10 font-mono"
          />
        </div>
      </FadeInUp>

      {/* Accordion */}
      <Accordion type="multiple" defaultValue={['renapo']} className="w-full space-y-3">

        {/* ── RENAPO ── */}
        <FadeInUp delay={0.2}>
          <AccordionItem value="renapo" className="border-0">
            <GlowCard glowColor="green" className="p-0 overflow-hidden">
              <AccordionTrigger className="px-6 py-4 hover:no-underline">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
                    <Building2 className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-semibold text-foreground">RENAPO</span>
                    <p className="text-xs text-muted-foreground">Registro Nacional de Poblacion</p>
                  </div>
                  {renapoResult?.success && (
                    <StatusBadge ok={renapoResult.data?.renapo_match ?? false} label={renapoResult.data?.renapo_match ? 'Match' : 'No Match'} />
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <div className="flex flex-col gap-4">
                  {/* Input row */}
                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        value={renapoCurp}
                        onChange={(e) => setRenapoCurp(e.target.value)}
                        placeholder="Ingrese CURP (ej. GOMR850315HDFRPN09)"
                        className="pl-10 font-mono text-sm"
                        onKeyDown={(e) => e.key === 'Enter' && handleRenapoQuery()}
                      />
                    </div>
                    <Button
                      onClick={handleRenapoQuery}
                      disabled={renapoLoading || !renapoCurp.trim()}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white shrink-0"
                    >
                      {renapoLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Search className="mr-2 h-4 w-4" />
                      )}
                      Consultar API
                    </Button>
                  </div>

                  {/* Results */}
                  <AnimatePresence mode="wait">
                    {renapoLoading && (
                      <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <LoadingSpinner />
                      </motion.div>
                    )}
                    {!renapoLoading && renapoResult && (
                      <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                        <RENAPOResults response={renapoResult} />
                      </motion.div>
                    )}
                    {!renapoLoading && !renapoResult && (
                      <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-6 text-center">
                        <Building2 className="mx-auto h-8 w-8 text-muted-foreground/40" />
                        <p className="mt-2 text-sm text-muted-foreground">Ingrese un CURP para consultar RENAPO</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AccordionContent>
            </GlowCard>
          </AccordionItem>
        </FadeInUp>

        {/* ── SAT ── */}
        <FadeInUp delay={0.25}>
          <AccordionItem value="sat" className="border-0">
            <GlowCard glowColor="cyan" className="p-0 overflow-hidden">
              <AccordionTrigger className="px-6 py-4 hover:no-underline">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10">
                    <Landmark className="h-4 w-4 text-cyan-400" />
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-semibold text-foreground">SAT</span>
                    <p className="text-xs text-muted-foreground">Servicio de Administracion Tributaria</p>
                  </div>
                  {satResult?.success && (
                    <StatusBadge ok={satResult.data?.sat_activo ?? false} label={satResult.data?.sat_activo ? 'Activo' : 'Inactivo'} />
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <div className="flex flex-col gap-4">
                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        value={satRfc}
                        onChange={(e) => setSatRfc(e.target.value)}
                        placeholder="Ingrese RFC (ej. GORR850315S47)"
                        className="pl-10 font-mono text-sm"
                        onKeyDown={(e) => e.key === 'Enter' && handleSatQuery()}
                      />
                    </div>
                    <Button
                      onClick={handleSatQuery}
                      disabled={satLoading || !satRfc.trim()}
                      className="bg-cyan-600 hover:bg-cyan-700 text-white shrink-0"
                    >
                      {satLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Search className="mr-2 h-4 w-4" />
                      )}
                      Consultar API
                    </Button>
                  </div>

                  <AnimatePresence mode="wait">
                    {satLoading && (
                      <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <LoadingSpinner />
                      </motion.div>
                    )}
                    {!satLoading && satResult && (
                      <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                        <SATResults response={satResult} />
                      </motion.div>
                    )}
                    {!satLoading && !satResult && (
                      <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-6 text-center">
                        <Landmark className="mx-auto h-8 w-8 text-muted-foreground/40" />
                        <p className="mt-2 text-sm text-muted-foreground">Ingrese un RFC para consultar SAT</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AccordionContent>
            </GlowCard>
          </AccordionItem>
        </FadeInUp>

        {/* ── IMSS ── */}
        <FadeInUp delay={0.3}>
          <AccordionItem value="imss" className="border-0">
            <GlowCard glowColor="purple" className="p-0 overflow-hidden">
              <AccordionTrigger className="px-6 py-4 hover:no-underline">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10">
                    <Briefcase className="h-4 w-4 text-purple-400" />
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-semibold text-foreground">IMSS</span>
                    <p className="text-xs text-muted-foreground">Instituto Mexicano del Seguro Social</p>
                  </div>
                  {imssResult?.success && (
                    <StatusBadge ok={imssResult.data?.info_disponible ?? false} label={imssResult.data?.info_disponible ? 'Disponible' : 'No Disponible'} />
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        value={imssNss}
                        onChange={(e) => setImssNss(e.target.value)}
                        placeholder="NSS (ej. 39015853157)"
                        className="pl-10 font-mono text-sm"
                      />
                    </div>
                    <div className="relative flex-1">
                      <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        value={imssCurp}
                        onChange={(e) => setImssCurp(e.target.value)}
                        placeholder="CURP (opcional)"
                        className="pl-10 font-mono text-sm"
                      />
                    </div>
                    <Button
                      onClick={handleImssQuery}
                      disabled={imssLoading || (!imssNss.trim() && !imssCurp.trim())}
                      className="bg-purple-600 hover:bg-purple-700 text-white shrink-0"
                    >
                      {imssLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Search className="mr-2 h-4 w-4" />
                      )}
                      Consultar API
                    </Button>
                  </div>

                  <AnimatePresence mode="wait">
                    {imssLoading && (
                      <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <LoadingSpinner />
                      </motion.div>
                    )}
                    {!imssLoading && imssResult && (
                      <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                        <IMSSResults response={imssResult} />
                      </motion.div>
                    )}
                    {!imssLoading && !imssResult && (
                      <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-6 text-center">
                        <Briefcase className="mx-auto h-8 w-8 text-muted-foreground/40" />
                        <p className="mt-2 text-sm text-muted-foreground">Ingrese NSS o CURP para consultar IMSS</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AccordionContent>
            </GlowCard>
          </AccordionItem>
        </FadeInUp>

        {/* ── RND ── */}
        <FadeInUp delay={0.35}>
          <AccordionItem value="rnd" className="border-0">
            <GlowCard glowColor="red" className="p-0 overflow-hidden">
              <AccordionTrigger className="px-6 py-4 hover:no-underline">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10">
                    <Scale className="h-4 w-4 text-red-400" />
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-semibold text-foreground">RND</span>
                    <p className="text-xs text-muted-foreground">Registro Nacional de Detenciones</p>
                  </div>
                  {rndResult?.success && (
                    <StatusBadge ok={!rndResult.data?.registro} label={rndResult.data?.registro ? 'Registro Encontrado' : 'Sin Registro'} />
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        value={rndNombre}
                        onChange={(e) => setRndNombre(e.target.value)}
                        placeholder="Nombre completo"
                        className="pl-10 text-sm"
                      />
                    </div>
                    <div className="relative flex-1">
                      <Hash className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        value={rndCurp}
                        onChange={(e) => setRndCurp(e.target.value)}
                        placeholder="CURP (opcional)"
                        className="pl-10 font-mono text-sm"
                      />
                    </div>
                    <Button
                      onClick={handleRndQuery}
                      disabled={rndLoading || (!rndNombre.trim() && !rndCurp.trim())}
                      className="bg-red-600 hover:bg-red-700 text-white shrink-0"
                    >
                      {rndLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Search className="mr-2 h-4 w-4" />
                      )}
                      Consultar API
                    </Button>
                  </div>

                  <AnimatePresence mode="wait">
                    {rndLoading && (
                      <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <LoadingSpinner />
                      </motion.div>
                    )}
                    {!rndLoading && rndResult && (
                      <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                        <RNDResults response={rndResult} />
                      </motion.div>
                    )}
                    {!rndLoading && !rndResult && (
                      <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-6 text-center">
                        <Scale className="mx-auto h-8 w-8 text-muted-foreground/40" />
                        <p className="mt-2 text-sm text-muted-foreground">Ingrese nombre o CURP para consultar RND</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AccordionContent>
            </GlowCard>
          </AccordionItem>
        </FadeInUp>

      </Accordion>
    </div>
  );
}
