'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FadeInUp, GlowCard, StaggerContainer, StaggerItem, PulseRing } from '@/components/animations/MotionComponents';
import {
  Shield,
  Search,
  Radar,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  GitCompareArrows,
  Languages,
  UserCheck,
  Volume2,
  Globe,
  MapPin,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { mockScreeningResults, mockScreeningWithMatch } from '@/lib/mock-data';
import type { ScreeningResult, ScreeningMatch } from '@/lib/types';

const globalSources = ['OFAC', 'ONU', 'OpenSanctions', 'PEP', 'Interpol'];
const mexicoSources = ['SAT 69-B', 'DOF', 'SCJN'];

function MatchBadge({ match }: { match: boolean }) {
  if (match) {
    return (
      <Badge className="bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30">
        <XCircle className="size-3 mr-1" />
        Coincidencia
      </Badge>
    );
  }
  return (
    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/30">
      <CheckCircle2 className="size-3 mr-1" />
      No Detectado
    </Badge>
  );
}

function ScoreBadge({ score, tipo }: { score: number; tipo: string }) {
  const color =
    score >= 90
      ? 'bg-red-500/20 text-red-400 border-red-500/30'
      : score >= 70
        ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
        : 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30';

  return (
    <Badge className={`${color} font-mono text-xs`}>
      {tipo === 'fuzzy' ? 'Fuzzy' : tipo === 'fonetica' ? 'Fonetica' : 'Exacta'}: {score}%
    </Badge>
  );
}

function ScreeningTable({ results }: { results: ScreeningResult[] }) {
  return (
    <StaggerContainer className="space-y-2" staggerDelay={0.08}>
      {results.map((result) => (
        <StaggerItem key={result.fuente}>
          <GlowCard glowColor={result.match ? 'red' : 'cyan'} className="p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`flex size-8 items-center justify-center rounded-md ${
                  result.match ? 'bg-red-500/10' : 'bg-emerald-500/10'
                }`}
              >
                {result.match ? (
                  <AlertTriangle className="size-4 text-red-400" />
                ) : (
                  <CheckCircle2 className="size-4 text-emerald-400" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-200">{result.fuente}</p>
                {result.coincidencias.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {result.coincidencias.map((c: ScreeningMatch, i: number) => (
                      <span key={i} className="text-xs text-gray-400">
                        {c.nombre} en {c.lista}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {result.coincidencias.map((c: ScreeningMatch, i: number) => (
                <ScoreBadge key={i} score={c.score} tipo={c.tipo} />
              ))}
              <MatchBadge match={result.match} />
            </div>
          </div>
          </GlowCard>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}

const matchingCapabilities = [
  {
    icon: GitCompareArrows,
    title: 'Fuzzy Matching',
    description: 'Deteccion de coincidencias parciales mediante algoritmos de distancia Levenshtein y Jaro-Winkler',
    color: 'cyan',
  },
  {
    icon: Languages,
    title: 'Normalizacion',
    description: 'Normalizacion automatica de nombres, acentos, caracteres especiales y variaciones ortograficas',
    color: 'green',
  },
  {
    icon: UserCheck,
    title: 'Alias',
    description: 'Deteccion de alias, diminutivos y variaciones de nombres conocidos en multiples culturas',
    color: 'purple',
  },
  {
    icon: Volume2,
    title: 'Coincidencias foneticas',
    description: 'Matching fonetico basado en algoritmos SoundEx y MetaPhone para variantes de pronunciacion',
    color: 'yellow',
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; iconBg: string }> = {
  cyan: { bg: 'bg-cyan-500/5', border: 'border-cyan-500/20', text: 'text-cyan-400', iconBg: 'bg-cyan-500/10' },
  green: { bg: 'bg-emerald-500/5', border: 'border-emerald-500/20', text: 'text-emerald-400', iconBg: 'bg-emerald-500/10' },
  purple: { bg: 'bg-purple-500/5', border: 'border-purple-500/20', text: 'text-purple-400', iconBg: 'bg-purple-500/10' },
  yellow: { bg: 'bg-yellow-500/5', border: 'border-yellow-500/20', text: 'text-yellow-400', iconBg: 'bg-yellow-500/10' },
};

export default function ComplianceIntelligence() {
  const [activeTab, setActiveTab] = useState('global');
  const [searchQuery, setSearchQuery] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanned, setScanned] = useState(false);
  const [showMatchDemo, setShowMatchDemo] = useState(false);

  const handleScan = useCallback(() => {
    setIsScanning(true);
    setScanProgress(0);
    setScanned(false);
    setShowMatchDemo(false);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setScanned(true);
          if (activeTab === 'matching') {
            setShowMatchDemo(true);
          }
          return 100;
        }
        return prev + 5;
      });
    }, 80);
  }, [activeTab]);

  const globalResults = mockScreeningResults.filter((r) => globalSources.includes(r.fuente));
  const mexicoResults = mockScreeningResults.filter((r) => mexicoSources.includes(r.fuente));
  const matchDemoResults = mockScreeningWithMatch.filter((r) => globalSources.includes(r.fuente));

  return (
    <div className="space-y-6">
      {/* Header with search */}
      <FadeInUp>
        <Card className="border-[#1E293B] bg-[#111827] shadow-none">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-cyan-500/10">
              <Shield className="size-5 text-cyan-400" />
            </div>
            <div>
              <CardTitle className="text-lg text-gray-100">Compliance Intelligence</CardTitle>
              {isScanning && <span className="ml-2 inline-flex items-center gap-1"><PulseRing color="#00D4FF" size={8} /><span className="text-[10px] text-cyan-400">Scanning</span></span>}
              <CardDescription className="text-gray-400">
                Screening contra listas restrictivas nacionales e internacionales
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
              <Input
                placeholder="Buscar nombre, CURP o RFC..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-[#1E293B] bg-[#0B1120] pl-9 text-gray-200 placeholder:text-gray-500 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/20"
              />
            </div>
            <Button
              onClick={handleScan}
              disabled={isScanning}
              className="bg-cyan-600 hover:bg-cyan-700 text-white gap-2"
            >
              <Radar className="size-4" />
              {isScanning ? 'Escaneando...' : 'Escanear'}
            </Button>
          </div>
          {isScanning && (
            <div className="mt-3 space-y-1">
              <div className="flex justify-between text-xs text-gray-400">
                <span>Escaneando listas restrictivas...</span>
                <span>{scanProgress}%</span>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Progress value={scanProgress} className="h-2 bg-[#1E293B] [&>[data-slot=progress-indicator]]:bg-cyan-500" />
              </motion.div>
            </div>
          )}
        </CardContent>
      </Card>
      </FadeInUp>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-[#111827] border border-[#1E293B]">
          <TabsTrigger
            value="global"
            className="data-[state=active]:bg-cyan-500/10 data-[state=active]:text-cyan-400"
          >
            <Globe className="size-4 mr-1" />
            Screening Global
          </TabsTrigger>
          <TabsTrigger
            value="mexico"
            className="data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400"
          >
            <MapPin className="size-4 mr-1" />
            Screening Mexico
          </TabsTrigger>
          <TabsTrigger
            value="matching"
            className="data-[state=active]:bg-purple-500/10 data-[state=active]:text-purple-400"
          >
            <GitCompareArrows className="size-4 mr-1" />
            Matching Inteligente
          </TabsTrigger>
        </TabsList>

        <TabsContent value="global">
          <Card className="border-[#1E293B] bg-[#111827] shadow-none">
            <CardHeader>
              <CardTitle className="text-base text-gray-200 flex items-center gap-2">
                <Globe className="size-4 text-cyan-400" />
                Listas Internacionales
              </CardTitle>
              <CardDescription>
                OFAC, ONU, OpenSanctions, PEP, Interpol
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!scanned && !isScanning ? (
                <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                  <Radar className="size-12 mb-3 opacity-30" />
                  <p className="text-sm">Ingrese un nombre y presione Escanear para iniciar el screening</p>
                </div>
              ) : isScanning ? (
                <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                  <div className="size-12 mb-3 animate-pulse rounded-full border-2 border-cyan-500/50 border-t-transparent" />
                  <p className="text-sm">Consultando listas restrictivas...</p>
                </div>
              ) : (
                <ScreeningTable results={globalResults} />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mexico">
          <Card className="border-[#1E293B] bg-[#111827] shadow-none">
            <CardHeader>
              <CardTitle className="text-base text-gray-200 flex items-center gap-2">
                <MapPin className="size-4 text-emerald-400" />
                Listas Nacionales Mexico
              </CardTitle>
              <CardDescription>
                SAT Art. 69-B, DOF, SCJN
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!scanned && !isScanning ? (
                <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                  <Radar className="size-12 mb-3 opacity-30" />
                  <p className="text-sm">Ingrese un nombre y presione Escanear para iniciar el screening</p>
                </div>
              ) : isScanning ? (
                <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                  <div className="size-12 mb-3 animate-pulse rounded-full border-2 border-emerald-500/50 border-t-transparent" />
                  <p className="text-sm">Consultando listas nacionales...</p>
                </div>
              ) : (
                <ScreeningTable results={mexicoResults} />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="matching">
          <div className="space-y-6">
            {/* Matching Capabilities */}
            <Card className="border-[#1E293B] bg-[#111827] shadow-none">
              <CardHeader>
                <CardTitle className="text-base text-gray-200 flex items-center gap-2">
                  <GitCompareArrows className="size-4 text-purple-400" />
                  Capacidades de Matching
                </CardTitle>
                <CardDescription>
                  Motor de matching inteligente con multiples algoritmos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {matchingCapabilities.map((cap) => {
                    const colors = colorMap[cap.color];
                    const Icon = cap.icon;
                    return (
                      <div
                        key={cap.title}
                        className={`rounded-lg border ${colors.border} ${colors.bg} p-4 transition-colors hover:${colors.border.replace('/20', '/40')}`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`flex size-8 items-center justify-center rounded-md ${colors.iconBg}`}>
                            <Icon className={`size-4 ${colors.text}`} />
                          </div>
                          <h4 className={`text-sm font-semibold ${colors.text}`}>{cap.title}</h4>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed">{cap.description}</p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Match Demo */}
            <Card className="border-[#1E293B] bg-[#111827] shadow-none">
              <CardHeader>
                <CardTitle className="text-base text-gray-200 flex items-center gap-2">
                  <AlertTriangle className="size-4 text-yellow-400" />
                  Demo: Fuzzy Match Detectado
                </CardTitle>
                <CardDescription>
                  Ejemplo de deteccion mediante matching inteligente
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!showMatchDemo && !isScanning ? (
                  <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                    <GitCompareArrows className="size-12 mb-3 opacity-30" />
                    <p className="text-sm">Presione Escanear para ver una demostracion del matching inteligente</p>
                  </div>
                ) : showMatchDemo ? (
                  <div className="space-y-4">
                    {/* Alert banner */}
                    <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/5 p-3 flex items-start gap-3">
                      <AlertTriangle className="size-5 text-yellow-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-yellow-300">Coincidencia Fuzzy Detectada</p>
                        <p className="text-xs text-gray-400 mt-1">
                          OpenSanctions reporta una coincidencia parcial con score 78%. Nombre encontrado:{' '}
                          <span className="text-yellow-300 font-mono">Roberto Gomez R.</span> en lista{' '}
                          <span className="text-yellow-300">OpenSanctions PEP</span>
                        </p>
                      </div>
                    </div>
                    <ScreeningTable results={matchDemoResults} />
                    <div className="flex items-center gap-4 text-xs text-gray-500 pt-2 border-t border-[#1E293B]">
                      <span>Algoritmo: Jaro-Winkler</span>
                      <span>Threshold: 75%</span>
                      <span>Score: 78%</span>
                      <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                        Requiere revision manual
                      </Badge>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                    <div className="size-10 mb-3 animate-pulse rounded-full border-2 border-purple-500/50 border-t-transparent" />
                    <p className="text-sm">Ejecutando matching inteligente...</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
