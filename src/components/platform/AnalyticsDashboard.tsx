'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3, TrendingUp, Shield, AlertTriangle, Activity, CheckCircle2, XCircle, ArrowUpRight } from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { mockDashboardMetrics } from '@/lib/mock-data';
import type { DashboardMetrics } from '@/lib/types';

const riskByRegion = [
  { region: 'Mexico', value: 45 },
  { region: 'Colombia', value: 20 },
  { region: 'Brasil', value: 18 },
  { region: 'Argentina', value: 12 },
  { region: 'Chile', value: 5 },
];

const riskByIndustry = [
  { industry: 'Fintech', value: 35 },
  { industry: 'Banking', value: 25 },
  { industry: 'E-commerce', value: 20 },
  { industry: 'HR', value: 15 },
  { industry: 'Other', value: 5 },
];

const regionColors = ['#00D4FF', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444'];

function StatCard({ icon: Icon, title, value, subtitle, trend, trendColor, iconBg, iconColor }: {
  icon: React.ElementType;
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: string;
  trendColor?: string;
  iconBg: string;
  iconColor: string;
}) {
  return (
    <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm text-slate-400">{title}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
            {trend && (
              <p className={`text-xs font-medium ${trendColor || 'text-slate-400'}`}>
                {trend}
              </p>
            )}
          </div>
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconBg}`}>
            <Icon className={`h-5 w-5 ${iconColor}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}

function CustomAreaTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload) return null;
  return (
    <div className="rounded-lg bg-[#111827] border border-[#1E293B] p-3 shadow-xl">
      <p className="text-xs text-slate-400 mb-2">{label}</p>
      {payload.map((entry, index) => (
        <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  );
}

function CustomBarTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload) return null;
  return (
    <div className="rounded-lg bg-[#111827] border border-[#1E293B] p-3 shadow-xl">
      <p className="text-xs text-slate-400 mb-1">{label}</p>
      {payload.map((entry, index) => (
        <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
          {entry.value}%
        </p>
      ))}
    </div>
  );
}

export default function AnalyticsDashboard() {
  const metrics: DashboardMetrics = mockDashboardMetrics;

  const trendData = metrics.tendencia.map(t => ({
    ...t,
    fecha: t.fecha.slice(5),
  }));

  const approvalRate = ((metrics.casos_aprobados / metrics.solicitudes_procesadas) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10">
              <BarChart3 className="h-5 w-5 text-cyan-400" />
            </div>
            <div>
              <CardTitle className="text-white text-lg">Dashboard Ejecutivo</CardTitle>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Activity}
          title="Solicitudes procesadas"
          value={metrics.solicitudes_procesadas.toLocaleString()}
          trend="+12% vs mes anterior"
          trendColor="text-emerald-400"
          iconBg="bg-cyan-500/10"
          iconColor="text-cyan-400"
        />
        <StatCard
          icon={Shield}
          title="Trust Score promedio"
          value={metrics.trust_score_promedio}
          iconBg="bg-emerald-500/10"
          iconColor="text-emerald-400"
        />
        <StatCard
          icon={AlertTriangle}
          title="Alertas activas"
          value={metrics.alertas}
          trend="Requiere atencion"
          trendColor="text-red-400"
          iconBg="bg-red-500/10"
          iconColor="text-red-400"
        />
        <StatCard
          icon={XCircle}
          title="Coincidencias sancionatorias"
          value={metrics.coincidencias_sancionatorias}
          iconBg="bg-yellow-500/10"
          iconColor="text-yellow-400"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Area Chart */}
        <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
          <CardHeader>
            <CardTitle className="text-white text-sm flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-cyan-400" />
              Tendencia de Solicitudes (30 dias)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSolicitudes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorAprobados" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorRechazados" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis
                    dataKey="fecha"
                    stroke="#475569"
                    tick={{ fill: '#64748B', fontSize: 10 }}
                    tickLine={false}
                    interval={4}
                  />
                  <YAxis
                    stroke="#475569"
                    tick={{ fill: '#64748B', fontSize: 10 }}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomAreaTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="solicitudes"
                    name="Solicitudes"
                    stroke="#00D4FF"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorSolicitudes)"
                  />
                  <Area
                    type="monotone"
                    dataKey="aprobados"
                    name="Aprobados"
                    stroke="#10B981"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorAprobados)"
                  />
                  <Area
                    type="monotone"
                    dataKey="rechazados"
                    name="Rechazados"
                    stroke="#EF4444"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRechazados)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Bar Chart */}
        <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
          <CardHeader>
            <CardTitle className="text-white text-sm flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-purple-400" />
              Riesgo por Region
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={riskByRegion} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis
                    dataKey="region"
                    stroke="#475569"
                    tick={{ fill: '#64748B', fontSize: 11 }}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="#475569"
                    tick={{ fill: '#64748B', fontSize: 10 }}
                    tickLine={false}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip content={<CustomBarTooltip />} />
                  <Bar dataKey="value" name="Riesgo" radius={[4, 4, 0, 0]} maxBarSize={50}>
                    {riskByRegion.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={regionColors[index]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk by Industry */}
        <Card className="border-[#1E293B] bg-[#111827] shadow-lg lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-white text-sm">Riesgo por Industria</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {riskByIndustry.map((item, index) => (
              <div key={index} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">{item.industry}</span>
                  <span className="text-cyan-400 font-mono font-semibold">{item.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#1E293B] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${item.value}%`,
                      backgroundColor: regionColors[index % regionColors.length],
                    }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Cases Summary */}
        <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
          <CardHeader>
            <CardTitle className="text-white text-sm">Resumen de Casos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
              <div>
                <p className="text-sm text-slate-400">Casos aprobados</p>
                <p className="text-xl font-bold text-emerald-400">{metrics.casos_aprobados.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-red-500/5 border border-red-500/20">
              <XCircle className="h-5 w-5 text-red-400 shrink-0" />
              <div>
                <p className="text-sm text-slate-400">Casos rechazados</p>
                <p className="text-xl font-bold text-red-400">{metrics.casos_rechazados.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-cyan-500/5 border border-cyan-500/20">
              <ArrowUpRight className="h-5 w-5 text-cyan-400 shrink-0" />
              <div>
                <p className="text-sm text-slate-400">Tasa de aprobacion</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold text-cyan-400">{approvalRate}%</p>
                  <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px]">
                    +2.3%
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
