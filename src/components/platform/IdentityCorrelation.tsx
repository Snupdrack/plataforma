'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Link2, CheckCircle2, XCircle, Loader2, Search } from 'lucide-react';
import { mockCorrelation } from '@/lib/mock-data';
import type { IdentityCorrelation } from '@/lib/types';

const initialFormData: Record<string, string> = {
  Nombre: 'Roberto Gomez Rodriguez',
  CURP: 'GOMR850315HDFRPN09',
  RFC: 'GORR850315S47',
  Correo: 'roberto.gomez@techcorp.com',
  Telefono: '+52 55 1234 5678',
  Dominio: 'techcorp.com',
  Empresa: 'TechCorp Solutions S.A. de C.V.',
  'Redes Sociales': 'linkedin.com/in/rgomez',
  Username: 'snupdrack',
};

function ConfidenceRing({ value, size = 160 }: { value: number; size?: number }) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedValue / 100) * circumference;

  useEffect(() => {
    if (value > 0) {
      const timer = setTimeout(() => setAnimatedValue(value), 100);
      return () => clearTimeout(timer);
    }
  }, [value]);

  const color = value >= 80 ? '#10B981' : value >= 50 ? '#F59E0B' : '#EF4444';
  const glowColor = value >= 80 ? 'rgba(16,185,129,0.3)' : value >= 50 ? 'rgba(245,158,11,0.3)' : 'rgba(239,68,68,0.3)';

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#1E293B"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 1.5s ease-out, stroke 0.3s ease',
            filter: `drop-shadow(0 0 6px ${glowColor})`,
          }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-4xl font-bold" style={{ color }}>
          {animatedValue}%
        </span>
        <span className="text-xs text-slate-400 mt-1">Confianza</span>
      </div>
    </div>
  );
}

export default function IdentityCorrelation() {
  const [formData, setFormData] = useState(initialFormData);
  const [isCorrelating, setIsCorrelating] = useState(false);
  const [result, setResult] = useState<IdentityCorrelation | null>(null);

  const handleCorrelate = () => {
    setIsCorrelating(true);
    setResult(null);
    setTimeout(() => {
      setResult(mockCorrelation);
      setIsCorrelating(false);
    }, 2000);
  };

  const handleFieldChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-emerald-400';
    if (confidence >= 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getConfidenceBarColor = (confidence: number) => {
    if (confidence >= 80) return 'bg-emerald-500';
    if (confidence >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10">
              <Link2 className="h-5 w-5 text-cyan-400" />
            </div>
            <div>
              <CardTitle className="text-white text-lg">Motor de Correlacion de Identidad</CardTitle>
              <CardDescription className="text-slate-400">
                Todos estos datos pertenecen a la misma persona?
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Input Form */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(formData).map(([field, value]) => (
              <div key={field} className="space-y-1.5">
                <label className="text-sm font-medium text-slate-300">{field}</label>
                <Input
                  value={value}
                  onChange={(e) => handleFieldChange(field, e.target.value)}
                  className="bg-[#0B1120] border-[#1E293B] text-slate-200 placeholder:text-slate-500 focus-visible:border-cyan-500/50 focus-visible:ring-cyan-500/20"
                  placeholder={field}
                />
              </div>
            ))}
          </div>

          <Button
            onClick={handleCorrelate}
            disabled={isCorrelating}
            className="w-full sm:w-auto bg-cyan-600 hover:bg-cyan-700 text-white font-semibold shadow-lg shadow-cyan-500/20"
          >
            {isCorrelating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Correlacionando...
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                Correlacionar Identidad
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Results */}
      {result && (
        <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Link2 className="h-5 w-5 text-cyan-400" />
              Resultado de Correlacion
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Score Display */}
            <div className="flex flex-col items-center gap-4 py-4">
              <ConfidenceRing value={result.identity_confidence} />
              <div className="flex items-center gap-4 text-sm">
                <Badge
                  variant="outline"
                  className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 px-3 py-1"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                  {result.data_points_matched}/{result.data_points_total} datos coincidentes
                </Badge>
              </div>
            </div>

            {/* Detail Table */}
            <div className="rounded-lg border border-[#1E293B] overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-[#1E293B] hover:bg-transparent">
                    <TableHead className="text-slate-300 font-semibold">Campo</TableHead>
                    <TableHead className="text-slate-300 font-semibold text-center">Estado</TableHead>
                    <TableHead className="text-slate-300 font-semibold text-center">Confianza</TableHead>
                    <TableHead className="text-slate-300 font-semibold w-[200px]">Nivel</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.details.map((detail, index) => (
                    <TableRow key={index} className="border-[#1E293B] hover:bg-[#0B1120]/50">
                      <TableCell className="text-slate-200 font-medium">{detail.field}</TableCell>
                      <TableCell className="text-center">
                        {detail.matched ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-400 mx-auto" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-400 mx-auto" />
                        )}
                      </TableCell>
                      <TableCell className={`text-center font-mono font-semibold ${getConfidenceColor(detail.confidence)}`}>
                        {detail.confidence}%
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 rounded-full bg-[#1E293B] overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-1000 ${getConfidenceBarColor(detail.confidence)}`}
                              style={{ width: `${detail.confidence}%` }}
                            />
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
