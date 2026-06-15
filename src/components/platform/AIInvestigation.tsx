'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FadeInUp, GlowCard, StaggerContainer, StaggerItem, PulseRing } from '@/components/animations/MotionComponents';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Brain, Loader2, CheckCircle2, XCircle, Shield, FileText, Sparkles } from 'lucide-react';
import { mockInvestigationReport } from '@/lib/mock-data';
import type { InvestigationReport } from '@/lib/types';

const subjectFields: { key: string; label: string; value: string }[] = [
  { key: 'nombre', label: 'Nombre', value: 'Roberto Gomez Rodriguez' },
  { key: 'curp', label: 'CURP', value: 'GOMR850315HDFRPN09' },
  { key: 'rfc', label: 'RFC', value: 'GORR850315S47' },
  { key: 'email', label: 'Email', value: 'roberto.gomez@techcorp.com' },
];

function TypewriterText({ text, speed = 25 }: { text: string; speed?: number }) {
  const [charIndex, setCharIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isComplete = charIndex >= text.length;
  const displayedText = text.slice(0, charIndex);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCharIndex(prev => {
        if (prev < text.length) {
          return prev + 1;
        }
        if (intervalRef.current) clearInterval(intervalRef.current);
        return prev;
      });
    }, speed);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [text, speed]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {displayedText}
      {!isComplete && charIndex > 0 && (
        <span className="inline-block w-0.5 h-4 bg-cyan-400 ml-0.5 animate-pulse align-middle" />
      )}
    </motion.span>
  );
}

function StatusBadge({ label, positive, icon: Icon }: { label: string; positive: boolean; icon?: React.ElementType }) {
  return (
    <div className="flex items-center gap-2 py-2 px-3 rounded-lg bg-[#0B1120] border border-[#1E293B]">
      {positive ? (
        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
      ) : (
        <XCircle className="h-4 w-4 text-red-400 shrink-0" />
      )}
      <span className="text-sm text-slate-300">{label}</span>
      {positive ? (
        <Badge variant="outline" className="ml-auto border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px]">
          Si
        </Badge>
      ) : (
        <Badge variant="outline" className="ml-auto border-red-500/30 bg-red-500/10 text-red-400 text-[10px]">
          No
        </Badge>
      )}
    </div>
  );
}

export default function AIInvestigation() {
  const [fields, setFields] = useState(subjectFields);
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState<InvestigationReport | null>(null);
  const [showReport, setShowReport] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setReport(null);
    setShowReport(false);
    setTimeout(() => {
      setReport(mockInvestigationReport);
      setIsGenerating(false);
      setTimeout(() => setShowReport(true), 300);
    }, 2500);
  };

  const handleFieldChange = (key: string, value: string) => {
    setFields(prev => prev.map(f => f.key === key ? { ...f, value } : f));
  };

  const getRiskBadgeConfig = (risk: string) => {
    switch (risk) {
      case 'Bajo': return { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400' };
      case 'Medio': return { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400' };
      case 'Alto': return { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400' };
      case 'Critico': return { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' };
      default: return { bg: 'bg-slate-500/10', border: 'border-slate-500/30', text: 'text-slate-400' };
    }
  };

  const getConfidenceBadgeConfig = (conf: string) => {
    switch (conf) {
      case 'Alto': return { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400' };
      case 'Medio': return { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400' };
      case 'Bajo': return { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' };
      default: return { bg: 'bg-slate-500/10', border: 'border-slate-500/30', text: 'text-slate-400' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Input */}
      <FadeInUp>
        <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
                <Brain className="h-5 w-5 text-purple-400" />
              </div>
              <div>
                <CardTitle className="text-white text-lg">Motor de Investigacion IA</CardTitle>
                <CardDescription className="text-slate-400">
                  Genera reportes de inteligencia con analisis automatizado
                </CardDescription>
              </div>
              {isGenerating && <span className="ml-2 inline-flex items-center gap-1"><PulseRing color="#A855F7" size={8} /><span className="text-[10px] text-purple-400">IA Activa</span></span>}
            </div>
          </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map(field => (
              <div key={field.key} className="space-y-1.5">
                <label className="text-sm font-medium text-slate-300">{field.label}</label>
                <Input
                  value={field.value}
                  onChange={(e) => handleFieldChange(field.key, e.target.value)}
                  className="bg-[#0B1120] border-[#1E293B] text-slate-200 placeholder:text-slate-500 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20"
                />
              </div>
            ))}
          </div>

          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white font-semibold shadow-lg shadow-purple-500/20"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generando Reporte...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generar Reporte
              </>
            )}
          </Button>
        </CardContent>
      </Card>
      </FadeInUp>
      {/* Loading Animation */}
      {isGenerating && (
        <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center gap-4 py-8">
              <div className="relative">
                <Brain className="h-12 w-12 text-purple-400 animate-pulse" />
                <Sparkles className="h-4 w-4 text-cyan-400 absolute -top-1 -right-1 animate-bounce" />
              </div>
              <div className="text-center">
                <p className="text-white font-medium">Analizando identidad...</p>
                <p className="text-sm text-slate-400 mt-1">Procesando datos de multiples fuentes</p>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Report */}
      {report && showReport && (
        <GlowCard glowColor="cyan">
        <Card className="border-0 bg-transparent shadow-none">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10">
                  <FileText className="h-5 w-5 text-cyan-400" />
                </div>
                <div>
                  <CardTitle className="text-white text-lg">Reporte de Investigacion</CardTitle>
                  <p className="text-sm text-slate-400 mt-0.5">{report.subject} &middot; {report.fecha}</p>
                </div>
              </div>
              <Badge variant="outline" className="border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                <Brain className="h-3 w-3 mr-1" />
                IA Generated
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Status Grid */}
            <FadeInUp delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Nivel de confianza */}
              <div className={`flex items-center gap-2 py-2 px-3 rounded-lg bg-[#0B1120] border border-[#1E293B]`}>
                <Shield className={`h-4 w-4 shrink-0 ${getConfidenceBadgeConfig(report.nivel_confianza).text}`} />
                <span className="text-sm text-slate-300">Nivel de confianza</span>
                <Badge
                  variant="outline"
                  className={`ml-auto ${getConfidenceBadgeConfig(report.nivel_confianza).bg} ${getConfidenceBadgeConfig(report.nivel_confianza).border} ${getConfidenceBadgeConfig(report.nivel_confianza).text} text-[10px]`}
                >
                  {report.nivel_confianza}
                </Badge>
              </div>

              <StatusBadge label="CURP valida" positive={report.curp_valida} />
              <StatusBadge label="RFC valido" positive={report.rfc_valido} />
              <StatusBadge label="Sanciones" positive={!report.sanciones} />
              <StatusBadge label="Presencia digital" positive={report.presencia_digital} />

              {/* Nivel de riesgo */}
              <div className={`flex items-center gap-2 py-2 px-3 rounded-lg bg-[#0B1120] border border-[#1E293B]`}>
                <Shield className={`h-4 w-4 shrink-0 ${getRiskBadgeConfig(report.nivel_riesgo).text}`} />
                <span className="text-sm text-slate-300">Nivel de riesgo</span>
                <Badge
                  variant="outline"
                  className={`ml-auto ${getRiskBadgeConfig(report.nivel_riesgo).bg} ${getRiskBadgeConfig(report.nivel_riesgo).border} ${getRiskBadgeConfig(report.nivel_riesgo).text} text-[10px]`}
                >
                  {report.nivel_riesgo}
                </Badge>
              </div>
            </div>
            </FadeInUp>

            {/* Recommendation */}
            <FadeInUp delay={0.2}>
            <div className="flex flex-col items-center py-4">
              <p className="text-sm text-slate-400 mb-2">Recomendacion</p>
              <span className="text-4xl font-bold text-emerald-400 tracking-wider">
                {report.recomendacion}
              </span>
            </div>
            </FadeInUp>

            {/* Resumen */}
            <FadeInUp delay={0.3}>
            <div className="rounded-lg bg-[#0B1120] border border-[#1E293B] p-4">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-4 w-4 text-cyan-400" />
                <h4 className="text-sm font-semibold text-slate-200">Resumen</h4>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                <TypewriterText text={report.resumen} speed={20} />
              </p>
            </div>
            </FadeInUp>
          </CardContent>
        </Card>
        </GlowCard>
      )}
    </div>
  );
}
