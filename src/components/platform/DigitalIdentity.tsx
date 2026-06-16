'use client';

import { useState, useCallback } from 'react';
import {
  Mail,
  Phone,
  AtSign,
  ShieldCheck,
  ShieldAlert,
  Eye,
  Globe,
  Server,
  Building2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Search,
  Wifi,
  Signal,
  MapPin,
  ShieldOff,
  UserCheck,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockEmailIntel, mockPhoneIntel, mockUsernameResult } from '@/lib/mock-data';
import type { EmailIntelligence, PhoneIntelligence, UsernameResult } from '@/lib/types';

function MiniStatusCard({
  icon: Icon,
  label,
  status,
  detail,
  statusColor,
}: {
  icon: React.ElementType;
  label: string;
  status: boolean | string;
  detail?: string;
  statusColor?: string;
}) {
  const isActive = typeof status === 'boolean' ? status : true;
  const color = statusColor || (isActive ? 'text-emerald-400' : 'text-gray-500');
  const bgColor = isActive ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-gray-500/5 border-gray-500/20';

  return (
    <div className={`rounded-lg border ${bgColor} p-3 flex items-start gap-3 transition-colors`}>
      <div className={`flex size-8 shrink-0 items-center justify-center rounded-md ${isActive ? 'bg-emerald-500/10' : 'bg-gray-500/10'}`}>
        <Icon className={`size-4 ${color}`} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-gray-400">{label}</p>
        <p className={`text-sm font-medium ${color} truncate`}>
          {typeof status === 'boolean' ? (status ? 'Detectado' : 'No detectado') : status}
        </p>
        {detail && <p className="text-xs text-gray-500 mt-0.5 truncate">{detail}</p>}
      </div>
    </div>
  );
}

function EmailIntelPanel({ data }: { data: EmailIntelligence }) {
  return (
    <div className="space-y-4">
      {/* HIBP Section */}
      <div className="rounded-lg border border-[#1E293B] bg-[#0B1120]/60 p-4">
        <div className="flex items-center gap-2 mb-3">
          <ShieldAlert className={`size-4 ${data.haveibeenpwned.breached ? 'text-red-400' : 'text-emerald-400'}`} />
          <h4 className="text-sm font-medium text-gray-200">HaveIBeenPwned</h4>
          {data.haveibeenpwned.breached ? (
            <Badge className="bg-red-500/20 text-red-400 border-red-500/30 ml-auto">
              {data.haveibeenpwned.breaches.length} brechas
            </Badge>
          ) : (
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 ml-auto">
              Sin brechas
            </Badge>
          )}
        </div>
        {data.haveibeenpwned.breached && (
          <div className="flex flex-wrap gap-2 mt-2">
            {data.haveibeenpwned.breaches.map((breach) => (
              <Badge key={breach} variant="outline" className="border-red-500/30 text-red-300 text-xs">
                {breach}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Status Cards Grid */}
      <div className="grid grid-cols-2 gap-3">
        <MiniStatusCard
          icon={CheckCircle2}
          label="Hunter.io Validacion"
          status={data.hunter_valid}
          detail={data.hunter_valid ? 'Email verificado' : 'No verificado'}
          statusColor={data.hunter_valid ? 'text-emerald-400' : 'text-red-400'}
        />
        <MiniStatusCard
          icon={Eye}
          label="Gravatar"
          status={data.gravatar}
          detail={data.gravatar ? 'Avatar encontrado' : 'Sin avatar'}
          statusColor={data.gravatar ? 'text-purple-400' : 'text-gray-500'}
        />
        <MiniStatusCard
          icon={Server}
          label="MX Records"
          status={data.mx_records}
          detail={data.mx_records ? 'Registro MX valido' : 'Sin registro MX'}
          statusColor={data.mx_records ? 'text-cyan-400' : 'text-red-400'}
        />
        <MiniStatusCard
          icon={Building2}
          label="Dominio Corporativo"
          status={data.dominio_corporativo}
          detail={data.dominio_corporativo ? 'Dominio empresarial' : 'Dominio personal'}
          statusColor={data.dominio_corporativo ? 'text-emerald-400' : 'text-yellow-400'}
        />
      </div>

      {/* Disposable Warning */}
      {data.disposable && (
        <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/5 p-3 flex items-center gap-3">
          <AlertTriangle className="size-5 text-yellow-400 shrink-0" />
          <div>
            <p className="text-sm font-medium text-yellow-300">Correo temporal detectado</p>
            <p className="text-xs text-gray-400">Este dominio esta asociado a servicios de correo temporal/desechable</p>
          </div>
        </div>
      )}

      {!data.disposable && (
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3 flex items-center gap-3">
          <CheckCircle2 className="size-5 text-emerald-400 shrink-0" />
          <div>
            <p className="text-sm font-medium text-emerald-300">Correo no temporal</p>
            <p className="text-xs text-gray-400">El dominio no esta asociado a servicios de correo temporal</p>
          </div>
        </div>
      )}
    </div>
  );
}

function PhoneIntelPanel({ data }: { data: PhoneIntelligence }) {
  const repColors: Record<string, { bg: string; text: string; border: string }> = {
    alta: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
    media: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/30' },
    baja: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30' },
  };
  const rep = repColors[data.reputacion] || repColors.media;

  return (
    <div className="space-y-4">
      {/* Main Info */}
      <div className="rounded-lg border border-[#1E293B] bg-[#0B1120]/60 p-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-md bg-cyan-500/10">
              <Signal className="size-4 text-cyan-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Operador</p>
              <p className="text-sm font-medium text-gray-200">{data.operador}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-md bg-purple-500/10">
              <Wifi className="size-4 text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Tipo de Linea</p>
              <p className="text-sm font-medium text-gray-200">{data.tipo_linea}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-md bg-emerald-500/10">
              <MapPin className="size-4 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Pais</p>
              <p className="text-sm font-medium text-gray-200">{data.pais}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className={`flex size-8 items-center justify-center rounded-md ${rep.bg}`}>
              <UserCheck className={`size-4 ${rep.text}`} />
            </div>
            <div>
              <p className="text-xs text-gray-400">Reputacion</p>
              <Badge className={`${rep.bg} ${rep.text} ${rep.border} capitalize`}>{data.reputacion}</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Spam Detection */}
      <div
        className={`rounded-lg border p-3 flex items-center gap-3 ${
          data.spam_detected
            ? 'border-red-500/30 bg-red-500/5'
            : 'border-emerald-500/30 bg-emerald-500/5'
        }`}
      >
        {data.spam_detected ? (
          <>
            <ShieldOff className="size-5 text-red-400 shrink-0" />
            <div>
              <p className="text-sm font-medium text-red-300">Spam detectado</p>
              <p className="text-xs text-gray-400">Este numero ha sido reportado como fuente de spam</p>
            </div>
          </>
        ) : (
          <>
            <ShieldCheck className="size-5 text-emerald-400 shrink-0" />
            <div>
              <p className="text-sm font-medium text-emerald-300">Sin reportes de spam</p>
              <p className="text-xs text-gray-400">Este numero no ha sido reportado como fuente de spam</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function UsernameIntelPanel({ data }: { data: UsernameResult }) {
  const platformIcons: Record<string, React.ElementType> = {
    GitHub: Globe,
    GitLab: Globe,
    Reddit: Globe,
    'X (Twitter)': AtSign,
    Instagram: Eye,
    TikTok: Eye,
    Discord: AtSign,
  };

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="flex items-center gap-3 rounded-lg border border-[#1E293B] bg-[#0B1120]/60 p-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-cyan-500/10">
          <Search className="size-5 text-cyan-400" />
        </div>
        <div>
          <p className="text-sm text-gray-400">Username analizado</p>
          <p className="text-lg font-mono font-semibold text-cyan-400">@{data.username}</p>
        </div>
        <Badge className="ml-auto bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
          {data.total_found}/{data.platforms.length} encontrados
        </Badge>
      </div>

      {/* Platform Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {data.platforms.map((platform) => {
          const Icon = platformIcons[platform.name] || Globe;
          return (
            <div
              key={platform.name}
              className={`rounded-lg border p-3 flex items-center gap-3 transition-colors ${
                platform.found
                  ? 'border-emerald-500/20 bg-emerald-500/5 hover:border-emerald-500/30'
                  : 'border-[#1E293B] bg-[#0B1120]/40 hover:bg-[#0B1120]/60'
              }`}
            >
              <div
                className={`flex size-9 shrink-0 items-center justify-center rounded-md ${
                  platform.found ? 'bg-emerald-500/10' : 'bg-gray-500/10'
                }`}
              >
                <Icon className={`size-4 ${platform.found ? 'text-emerald-400' : 'text-gray-500'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`text-sm font-medium ${platform.found ? 'text-gray-200' : 'text-gray-500'}`}>
                    {platform.name}
                  </p>
                  {platform.found ? (
                    <CheckCircle2 className="size-3.5 text-emerald-400" />
                  ) : (
                    <XCircle className="size-3.5 text-gray-500" />
                  )}
                </div>
                {platform.found && platform.url && (
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-cyan-400 hover:text-cyan-300 truncate block flex items-center gap-1"
                  >
                    {platform.url}
                    <ExternalLink className="size-3 shrink-0" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function DigitalIdentity() {
  const [activeTab, setActiveTab] = useState('email');
  const [emailInput, setEmailInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [usernameInput, setUsernameInput] = useState('');

  const [emailLoading, setEmailLoading] = useState(false);
  const [phoneLoading, setPhoneLoading] = useState(false);
  const [usernameLoading, setUsernameLoading] = useState(false);

  const [emailResult, setEmailResult] = useState<EmailIntelligence | null>(null);
  const [phoneResult, setPhoneResult] = useState<PhoneIntelligence | null>(null);
  const [usernameResult, setUsernameResult] = useState<UsernameResult | null>(null);

  const analyzeEmail = useCallback(() => {
    setEmailLoading(true);
    setEmailResult(null);
    setTimeout(() => {
      setEmailResult(mockEmailIntel);
      setEmailLoading(false);
    }, 1500);
  }, []);

  const analyzePhone = useCallback(() => {
    setPhoneLoading(true);
    setPhoneResult(null);
    setTimeout(() => {
      setPhoneResult(mockPhoneIntel);
      setPhoneLoading(false);
    }, 1200);
  }, []);

  const analyzeUsername = useCallback(() => {
    setUsernameLoading(true);
    setUsernameResult(null);
    setTimeout(() => {
      setUsernameResult(mockUsernameResult);
      setUsernameLoading(false);
    }, 1800);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-[#1E293B] bg-[#111827] shadow-none">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-purple-500/10">
              <AtSign className="size-5 text-purple-400" />
            </div>
            <div>
              <CardTitle className="text-lg text-gray-100">Digital Identity Intelligence</CardTitle>
              <CardDescription className="text-gray-400">
                Analisis de identidad digital: email, telefono y usernames
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-[#111827] border border-[#1E293B]">
          <TabsTrigger
            value="email"
            className="data-[state=active]:bg-purple-500/10 data-[state=active]:text-purple-400"
          >
            <Mail className="size-4 mr-1" />
            Email
          </TabsTrigger>
          <TabsTrigger
            value="phone"
            className="data-[state=active]:bg-cyan-500/10 data-[state=active]:text-cyan-400"
          >
            <Phone className="size-4 mr-1" />
            Phone
          </TabsTrigger>
          <TabsTrigger
            value="username"
            className="data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400"
          >
            <AtSign className="size-4 mr-1" />
            Username
          </TabsTrigger>
        </TabsList>

        <TabsContent value="email">
          <Card className="border-[#1E293B] bg-[#111827] shadow-none">
            <CardHeader>
              <CardTitle className="text-base text-gray-200 flex items-center gap-2">
                <Mail className="size-4 text-purple-400" />
                Email Intelligence
              </CardTitle>
              <CardDescription>Analisis de correo electronico y verificacion de dominio</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
                  <Input
                    placeholder="correo@ejemplo.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="border-[#1E293B] bg-[#0B1120] pl-9 text-gray-200 placeholder:text-gray-500 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20"
                  />
                </div>
                <Button
                  onClick={analyzeEmail}
                  disabled={emailLoading}
                  className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
                >
                  {emailLoading ? (
                    <div className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  ) : (
                    <Search className="size-4" />
                  )}
                  {emailLoading ? 'Analizando...' : 'Analizar'}
                </Button>
              </div>

              {emailLoading && (
                <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                  <div className="size-12 mb-3 animate-pulse rounded-full border-2 border-purple-500/50 border-t-transparent" />
                  <p className="text-sm">Consultando fuentes de inteligencia de email...</p>
                </div>
              )}

              {emailResult && !emailLoading && <EmailIntelPanel data={emailResult} />}

              {!emailResult && !emailLoading && (
                <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                  <Mail className="size-12 mb-3 opacity-30" />
                  <p className="text-sm">Ingrese un correo electronico y presione Analizar</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="phone">
          <Card className="border-[#1E293B] bg-[#111827] shadow-none">
            <CardHeader>
              <CardTitle className="text-base text-gray-200 flex items-center gap-2">
                <Phone className="size-4 text-cyan-400" />
                Phone Intelligence
              </CardTitle>
              <CardDescription>Analisis de telefono y verificacion de linea</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Phone className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
                  <Input
                    placeholder="+52 55 1234 5678"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="border-[#1E293B] bg-[#0B1120] pl-9 text-gray-200 placeholder:text-gray-500 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/20"
                  />
                </div>
                <Button
                  onClick={analyzePhone}
                  disabled={phoneLoading}
                  className="bg-cyan-600 hover:bg-cyan-700 text-white gap-2"
                >
                  {phoneLoading ? (
                    <div className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  ) : (
                    <Search className="size-4" />
                  )}
                  {phoneLoading ? 'Analizando...' : 'Analizar'}
                </Button>
              </div>

              {phoneLoading && (
                <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                  <div className="size-12 mb-3 animate-pulse rounded-full border-2 border-cyan-500/50 border-t-transparent" />
                  <p className="text-sm">Consultando fuentes de inteligencia telefonica...</p>
                </div>
              )}

              {phoneResult && !phoneLoading && <PhoneIntelPanel data={phoneResult} />}

              {!phoneResult && !phoneLoading && (
                <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                  <Phone className="size-12 mb-3 opacity-30" />
                  <p className="text-sm">Ingrese un numero de telefono y presione Analizar</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="username">
          <Card className="border-[#1E293B] bg-[#111827] shadow-none">
            <CardHeader>
              <CardTitle className="text-base text-gray-200 flex items-center gap-2">
                <AtSign className="size-4 text-emerald-400" />
                Username Intelligence
              </CardTitle>
              <CardDescription>Busqueda de username en multiples plataformas</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <AtSign className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
                  <Input
                    placeholder="username"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    className="border-[#1E293B] bg-[#0B1120] pl-9 text-gray-200 placeholder:text-gray-500 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20"
                  />
                </div>
                <Button
                  onClick={analyzeUsername}
                  disabled={usernameLoading}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
                >
                  {usernameLoading ? (
                    <div className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  ) : (
                    <Search className="size-4" />
                  )}
                  {usernameLoading ? 'Analizando...' : 'Analizar'}
                </Button>
              </div>

              {usernameLoading && (
                <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                  <div className="size-12 mb-3 animate-pulse rounded-full border-2 border-emerald-500/50 border-t-transparent" />
                  <p className="text-sm">Buscando username en plataformas...</p>
                </div>
              )}

              {usernameResult && !usernameLoading && <UsernameIntelPanel data={usernameResult} />}

              {!usernameResult && !usernameLoading && (
                <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                  <AtSign className="size-12 mb-3 opacity-30" />
                  <p className="text-sm">Ingrese un username y presione Analizar</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
