'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FadeInUp, GlowCard, StaggerContainer, StaggerItem, PulseRing } from '@/components/animations/MotionComponents';
import {
  Shield,
  Fingerprint,
  FileCheck2,
  ScanFace,
  CheckCircle2,
  XCircle,
  Loader2,
  Search,
  User,
  Calendar,
  MapPin,
  Lock,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { mockCURPValidation, mockRFCValidation } from '@/lib/mock-data';
import type { CURPValidation, RFCValidation } from '@/lib/types';
import { cn } from '@/lib/utils';

function StatusRow({ label, ok, detail }: { label: string; ok: boolean; detail?: string }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2">
        {detail && <span className="text-xs text-muted-foreground">{detail}</span>}
        {ok ? (
          <CheckCircle2 className="h-4 w-4 text-synk-green" />
        ) : (
          <XCircle className="h-4 w-4 text-synk-red" />
        )}
      </div>
    </div>
  );
}

function CURPTab() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CURPValidation | null>(null);

  const handleValidate = () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult({ ...mockCURPValidation, input: input.trim().toUpperCase() });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Input */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Fingerprint className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ingresa CURP (ej. GOMR850315HDFRPN09)"
            className="pl-10 font-mono uppercase"
            onKeyDown={(e) => e.key === 'Enter' && handleValidate()}
          />
        </div>
        <Button onClick={handleValidate} disabled={loading || !input.trim()}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          Validar
        </Button>
      </div>

      {/* Loading */}
      {loading && (
        <Card className="border-border bg-card">
          <CardContent className="flex flex-col items-center gap-3 py-10">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Validando CURP contra RENAPO...</p>
          </CardContent>
        </Card>
      )}

      {/* Results */}
      {result && !loading && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <GlowCard glowColor={result.valid ? 'green' : 'red'} className="p-0">
          <Card className="border-0 bg-transparent shadow-none">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg', result.valid ? 'bg-synk-green/10' : 'bg-synk-red/10')}>
                {result.valid ? (
                  <Shield className="h-5 w-5 text-synk-green" />
                ) : (
                  <XCircle className="h-5 w-5 text-synk-red" />
                )}
              </div>
              <div>
                <CardTitle className="text-base font-mono text-foreground">{result.input}</CardTitle>
                <p className="text-xs text-muted-foreground">
                  {result.valid ? 'CURP Valida' : 'CURP Invalida'}
                </p>
              </div>
              <Badge
                className={cn(
                  'ml-auto',
                  result.valid
                    ? 'bg-synk-green/10 text-synk-green border-synk-green/20'
                    : 'bg-synk-red/10 text-synk-red border-synk-red/20'
                )}
                variant="outline"
              >
                {result.valid ? 'VALIDO' : 'INVALIDO'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {/* Validation checks */}
            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Verificaciones
              </h4>
              <div className="rounded-lg border border-border bg-background/50 px-4">
                <StatusRow label="Formato valido" ok={result.formato_valido} />
                <Separator className="bg-border" />
                <StatusRow label="Digito verificador" ok={result.digito_verificador} />
                <Separator className="bg-border" />
                <StatusRow label="RENAPO match" ok={result.renapo_match} />
                {result.renapo_match && <span className="flex items-center gap-1.5 ml-2"><PulseRing color="#10B981" size={8} /><span className="text-[10px] text-emerald-400">Live</span></span>}
              </div>
            </div>

            {/* Extracted components */}
            {result.componentes && (
              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Componentes Extraidos
                </h4>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { icon: User, label: 'Nombre', value: result.componentes.nombre },
                    { icon: User, label: 'Apellido Paterno', value: result.componentes.apellido_paterno },
                    { icon: User, label: 'Apellido Materno', value: result.componentes.apellido_materno },
                    { icon: Calendar, label: 'Fecha de Nacimiento', value: result.componentes.fecha_nacimiento },
                    { icon: Shield, label: 'Sexo', value: result.componentes.sexo === 'H' ? 'Hombre' : 'Mujer' },
                    { icon: MapPin, label: 'Entidad Federativa', value: result.componentes.entidad_federativa },
                  ].map((comp) => (
                    <div
                      key={comp.label}
                      className="flex items-center gap-2.5 rounded-lg border border-border bg-background/50 px-3 py-2"
                    >
                      <comp.icon className="h-4 w-4 shrink-0 text-primary" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-muted-foreground">{comp.label}</p>
                        <p className="truncate text-sm font-medium text-foreground">{comp.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Inconsistencies */}
            {result.inconsistencias.length > 0 && (
              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-synk-red">
                  Inconsistencias
                </h4>
                <div className="rounded-lg border border-synk-red/20 bg-synk-red/5 px-4 py-3">
                  <ul className="flex flex-col gap-1">
                    {result.inconsistencias.map((inc, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-synk-red">
                        <XCircle className="h-3.5 w-3.5 shrink-0" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {result.inconsistencias.length === 0 && result.valid && (
              <div className="flex items-center gap-2 rounded-lg border border-synk-green/20 bg-synk-green/5 px-4 py-3">
                <CheckCircle2 className="h-4 w-4 text-synk-green" />
                <span className="text-sm text-synk-green">Sin inconsistencias detectadas</span>
              </div>
            )}
          </CardContent>
          </Card>
        </GlowCard>
        </motion.div>
      )}
    </div>
  );
}

function RFCTab() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RFCValidation | null>(null);

  const handleValidate = () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult({ ...mockRFCValidation, input: input.trim().toUpperCase() });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Input */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ingresa RFC (ej. GORR850315S47)"
            className="pl-10 font-mono uppercase"
            onKeyDown={(e) => e.key === 'Enter' && handleValidate()}
          />
        </div>
        <Button onClick={handleValidate} disabled={loading || !input.trim()}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          Validar
        </Button>
      </div>

      {/* Loading */}
      {loading && (
        <Card className="border-border bg-card">
          <CardContent className="flex flex-col items-center gap-3 py-10">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Validando RFC contra SAT...</p>
          </CardContent>
        </Card>
      )}

      {/* Results */}
      {result && !loading && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <GlowCard glowColor={result.valid ? 'green' : 'red'} className="p-0">
          <Card className="border-0 bg-transparent shadow-none">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg', result.valid ? 'bg-synk-green/10' : 'bg-synk-red/10')}>
                {result.valid ? (
                  <Shield className="h-5 w-5 text-synk-green" />
                ) : (
                  <XCircle className="h-5 w-5 text-synk-red" />
                )}
              </div>
              <div>
                <CardTitle className="text-base font-mono text-foreground">{result.input}</CardTitle>
                <p className="text-xs text-muted-foreground">
                  {result.valid ? 'RFC Valido' : 'RFC Invalido'}
                </p>
              </div>
              <Badge
                className={cn(
                  'ml-auto',
                  result.valid
                    ? 'bg-synk-green/10 text-synk-green border-synk-green/20'
                    : 'bg-synk-red/10 text-synk-red border-synk-red/20'
                )}
                variant="outline"
              >
                {result.valid ? 'VALIDO' : 'INVALIDO'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { label: 'Tipo', value: result.tipo === 'fisica' ? 'Persona Fisica' : 'Persona Moral', icon: User },
                { label: 'Homoclave', value: result.homoclave, icon: Lock },
                { label: 'Situacion Fiscal', value: result.situacion_fiscal, icon: FileCheck2 },
                { label: 'SAT Activo', value: result.sat_activo ? 'Si' : 'No', icon: CheckCircle2, ok: result.sat_activo },
                { label: 'Regimen Fiscal', value: result.regimen_fiscal, icon: Shield },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-lg border border-border bg-background/50 px-3 py-3"
                >
                  <item.icon
                    className={cn(
                      'h-4 w-4 shrink-0',
                      'ok' in item
                        ? item.ok
                          ? 'text-synk-green'
                          : 'text-synk-red'
                        : 'text-primary'
                    )}
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] text-muted-foreground">{item.label}</p>
                    <p
                      className={cn(
                        'truncate text-sm font-medium',
                        'ok' in item
                          ? item.ok
                            ? 'text-synk-green'
                            : 'text-synk-red'
                          : 'text-foreground'
                      )}
                    >
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          </Card>
        </GlowCard>
        </motion.div>
      )}
    </div>
  );
}

function DocumentTab() {
  const documents = [
    { name: 'INE / IFE', description: 'Identificacion oficial mexicana', icon: FileCheck2 },
    { name: 'Pasaporte', description: 'Documento de viaje internacional', icon: Shield },
    { name: 'Cedula Profesional', description: 'Documento profesional SEP', icon: FileCheck2 },
    { name: 'Cartilla Militar', description: 'Servicio Militar Nacional', icon: FileCheck2 },
    { name: 'Licencia de Conducir', description: 'Permiso de conduccion estatal', icon: FileCheck2 },
    { name: 'Acta de Nacimiento', description: 'Registro civil', icon: FileCheck2 },
  ];

  return (
    <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {documents.map((doc) => (
        <StaggerItem key={doc.name}>
          <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.3 }}>
            <Card className="border-border bg-card relative overflow-hidden">
              <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <doc.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">{doc.name}</h3>
                <p className="text-xs text-muted-foreground">{doc.description}</p>
                <Badge
                  className="bg-synk-yellow/10 text-synk-yellow border-synk-yellow/20"
                  variant="outline"
                >
                  Proximamente
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}

function BiometryTab() {
  const features = [
    {
      name: 'Face Match',
      description: 'Comparacion de rostro contra foto oficial INE/RENAPO con matching score',
      icon: ScanFace,
    },
    {
      name: 'Selfie Verification',
      description: 'Verificacion en tiempo real de selfie con documento de identidad',
      icon: ScanFace,
    },
    {
      name: 'Liveness Detection',
      description: 'Deteccion de vida anti-spoofing con desafios de movimiento',
      icon: ScanFace,
    },
  ];

  return (
    <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {features.map((feat) => (
        <StaggerItem key={feat.name}>
          <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.3 }}>
            <Card className="border-border bg-card relative overflow-hidden">
              <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-synk-purple/10">
                  <feat.icon className="h-7 w-7 text-synk-purple" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">{feat.name}</h3>
                <p className="max-w-[240px] text-xs text-muted-foreground">{feat.description}</p>
                <Badge
                  className="bg-synk-purple/10 text-synk-purple border-synk-purple/20"
                  variant="outline"
                >
                  Proximamente
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}

export default function IdentityVerification() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <FadeInUp>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Identity Verification</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Verificacion de identidad con inteligencia CURP, RFC, documentos y biometria
          </p>
        </div>
      </FadeInUp>

      {/* Tabs */}
      <Tabs defaultValue="curp" className="w-full">
        <TabsList>
          <TabsTrigger value="curp">
            <Fingerprint className="mr-1.5 h-4 w-4" />
            CURP Intelligence
          </TabsTrigger>
          <TabsTrigger value="rfc">
            <Lock className="mr-1.5 h-4 w-4" />
            RFC Intelligence
          </TabsTrigger>
          <TabsTrigger value="docs">
            <FileCheck2 className="mr-1.5 h-4 w-4" />
            Document Verification
          </TabsTrigger>
          <TabsTrigger value="bio">
            <ScanFace className="mr-1.5 h-4 w-4" />
            Biometria
          </TabsTrigger>
        </TabsList>

        <TabsContent value="curp">
          <CURPTab />
        </TabsContent>

        <TabsContent value="rfc">
          <RFCTab />
        </TabsContent>

        <TabsContent value="docs">
          <DocumentTab />
        </TabsContent>

        <TabsContent value="bio">
          <BiometryTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
