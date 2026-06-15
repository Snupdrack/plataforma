'use client';

import React, { useState } from 'react';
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
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { mockRENAPO, mockSAT, mockIMSS, mockRND } from '@/lib/mock-data';
import type { RENAPORecord, SATRecord, IMSSRecord, RNDRecord } from '@/lib/types';
import { cn } from '@/lib/utils';

function StatusBadge({ ok, label }: { ok: boolean; label: string }) {
  return (
    <Badge
      className={cn(
        'text-xs',
        ok
          ? 'bg-synk-green/10 text-synk-green border-synk-green/20'
          : 'bg-synk-red/10 text-synk-red border-synk-red/20'
      )}
      variant="outline"
    >
      {ok ? <CheckCircle2 className="mr-1 h-3 w-3" /> : <XCircle className="mr-1 h-3 w-3" />}
      {label}
    </Badge>
  );
}

function DataField({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string | number | boolean }) {
  const displayValue = typeof value === 'boolean' ? (value ? 'Si' : 'No') : String(value);
  return (
    <div className="flex items-center gap-2.5 rounded-lg border border-border bg-background/50 px-3 py-2.5">
      <Icon className="h-4 w-4 shrink-0 text-primary" />
      <div className="min-w-0">
        <p className="text-[10px] text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium text-foreground">{displayValue}</p>
      </div>
    </div>
  );
}

function RENAPOSection({ data }: { data: RENAPORecord }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-synk-green/10">
            <Building2 className="h-4 w-4 text-synk-green" />
          </div>
          <span className="text-sm font-medium text-foreground">Registro Nacional de Poblacion</span>
        </div>
        <StatusBadge ok={data.match} label={data.match ? 'Match' : 'No Match'} />
      </div>
      <Separator className="bg-border" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <DataField icon={Hash} label="CURP" value={data.curp} />
        <DataField icon={User} label="Nombre" value={data.nombre} />
        <DataField icon={Calendar} label="Fecha de Nacimiento" value={data.fecha_nacimiento} />
        <DataField icon={Shield} label="Sexo" value={data.sexo === 'H' ? 'Hombre' : 'Mujer'} />
        <DataField icon={MapPin} label="Entidad Federativa" value={data.entidad_federativa} />
      </div>
    </div>
  );
}

function SATSection({ data }: { data: SATRecord }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-synk-green/10">
            <Landmark className="h-4 w-4 text-synk-green" />
          </div>
          <span className="text-sm font-medium text-foreground">Servicio de Administracion Tributaria</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge ok={data.match} label={data.match ? 'Match' : 'No Match'} />
          <StatusBadge ok={data.estatus === 'activo'} label={data.estatus === 'activo' ? 'Activo' : 'Inactivo'} />
        </div>
      </div>
      <Separator className="bg-border" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <DataField icon={Hash} label="RFC" value={data.rfc} />
        <DataField icon={FileText} label="Constancia Fiscal" value={data.constancia_fiscal ? 'Disponible' : 'No disponible'} />
        <DataField icon={Briefcase} label="Regimen Fiscal" value={data.regimen_fiscal} />
        <DataField icon={CheckCircle2} label="Estatus" value={data.estatus === 'activo' ? 'Activo' : 'Inactivo'} />
      </div>
    </div>
  );
}

function IMSSSection({ data }: { data: IMSSRecord }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Briefcase className="h-4 w-4 text-primary" />
          </div>
          <span className="text-sm font-medium text-foreground">Instituto Mexicano del Seguro Social</span>
        </div>
        <StatusBadge ok={data.info_disponible} label={data.info_disponible ? 'Disponible' : 'No Disponible'} />
      </div>
      <Separator className="bg-border" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <DataField icon={Hash} label="NSS" value={data.nss} />
        <DataField icon={Clock} label="Vigencia" value={data.vigencia} />
        <DataField icon={FileText} label="Info Disponible" value={data.info_disponible ? 'Si' : 'No'} />
      </div>
    </div>
  );
}

function RNDSection({ data }: { data: RNDRecord }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', data.registro ? 'bg-synk-red/10' : 'bg-synk-green/10')}>
            <Scale className={cn('h-4 w-4', data.registro ? 'text-synk-red' : 'text-synk-green')} />
          </div>
          <span className="text-sm font-medium text-foreground">Registro Nacional de Detenidos</span>
        </div>
        <StatusBadge ok={!data.registro} label={data.registro ? 'Registro Encontrado' : 'Sin Registro'} />
      </div>
      <Separator className="bg-border" />
      {data.registro ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {data.fecha_detencion && <DataField icon={Calendar} label="Fecha de Detencion" value={data.fecha_detencion} />}
          {data.autoridad && <DataField icon={Shield} label="Autoridad" value={data.autoridad} />}
          {data.ubicacion && <DataField icon={MapPin} label="Ubicacion" value={data.ubicacion} />}
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-lg border border-synk-green/20 bg-synk-green/5 px-4 py-3">
          <CheckCircle2 className="h-4 w-4 text-synk-green" />
          <span className="text-sm text-synk-green">
            No se encontro registro en el RND
          </span>
        </div>
      )}
    </div>
  );
}

export default function GovernmentIntelligence() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRENAPO = searchQuery
    ? mockRENAPO.curp.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mockRENAPO.nombre.toLowerCase().includes(searchQuery.toLowerCase())
      ? mockRENAPO
      : null
    : mockRENAPO;

  const filteredSAT = searchQuery
    ? mockSAT.rfc.toLowerCase().includes(searchQuery.toLowerCase())
      ? mockSAT
      : null
    : mockSAT;

  const filteredIMSS = searchQuery
    ? mockIMSS.nss.includes(searchQuery)
      ? mockIMSS
      : null
    : mockIMSS;

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Government Intelligence</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Consulta de registros gubernamentales: RENAPO, SAT, IMSS, RND
        </p>
      </div>

      {/* Search bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar por CURP, RFC o NSS..."
          className="pl-10 font-mono"
        />
      </div>

      {/* Accordion */}
      <Accordion type="multiple" defaultValue={['renapo', 'sat', 'imss', 'rnd']} className="w-full">
        <AccordionItem value="renapo">
          <Card className="border-border bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-synk-green/10">
                  <Building2 className="h-4 w-4 text-synk-green" />
                </div>
                <div className="text-left">
                  <span className="text-sm font-semibold text-foreground">RENAPO</span>
                  <p className="text-xs text-muted-foreground">Registro Nacional de Poblacion</p>
                </div>
                {filteredRENAPO && (
                  <StatusBadge ok={filteredRENAPO.match} label={filteredRENAPO.match ? 'Match' : 'No Match'} />
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6">
              {filteredRENAPO ? (
                <RENAPOSection data={filteredRENAPO} />
              ) : (
                <p className="py-4 text-sm text-muted-foreground">No se encontraron resultados para la busqueda.</p>
              )}
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="sat">
          <Card className="border-border bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-synk-green/10">
                  <Landmark className="h-4 w-4 text-synk-green" />
                </div>
                <div className="text-left">
                  <span className="text-sm font-semibold text-foreground">SAT</span>
                  <p className="text-xs text-muted-foreground">Servicio de Administracion Tributaria</p>
                </div>
                {filteredSAT && (
                  <StatusBadge ok={filteredSAT.match} label={filteredSAT.match ? 'Match' : 'No Match'} />
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6">
              {filteredSAT ? (
                <SATSection data={filteredSAT} />
              ) : (
                <p className="py-4 text-sm text-muted-foreground">No se encontraron resultados para la busqueda.</p>
              )}
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="imss">
          <Card className="border-border bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <Briefcase className="h-4 w-4 text-primary" />
                </div>
                <div className="text-left">
                  <span className="text-sm font-semibold text-foreground">IMSS</span>
                  <p className="text-xs text-muted-foreground">Instituto Mexicano del Seguro Social</p>
                </div>
                {filteredIMSS && (
                  <StatusBadge ok={filteredIMSS.info_disponible} label={filteredIMSS.info_disponible ? 'Disponible' : 'No Disponible'} />
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6">
              {filteredIMSS ? (
                <IMSSSection data={filteredIMSS} />
              ) : (
                <p className="py-4 text-sm text-muted-foreground">No se encontraron resultados para la busqueda.</p>
              )}
            </AccordionContent>
          </Card>
        </AccordionItem>

        <AccordionItem value="rnd">
          <Card className="border-border bg-card">
            <AccordionTrigger className="px-6 py-4 hover:no-underline">
              <div className="flex items-center gap-3">
                <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', mockRND.registro ? 'bg-synk-red/10' : 'bg-synk-green/10')}>
                  <Scale className={cn('h-4 w-4', mockRND.registro ? 'text-synk-red' : 'text-synk-green')} />
                </div>
                <div className="text-left">
                  <span className="text-sm font-semibold text-foreground">RND</span>
                  <p className="text-xs text-muted-foreground">Registro Nacional de Detenidos</p>
                </div>
                <StatusBadge ok={!mockRND.registro} label={mockRND.registro ? 'Registro Encontrado' : 'Sin Registro'} />
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6">
              <RNDSection data={mockRND} />
            </AccordionContent>
          </Card>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
