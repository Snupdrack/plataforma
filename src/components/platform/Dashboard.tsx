'use client';

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  Gavel,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  XCircle,
  Percent,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockDashboardMetrics } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const COLORS = {
  cyan: '#00D4FF',
  green: '#10B981',
  red: '#EF4444',
  yellow: '#F59E0B',
  purple: '#8B5CF6',
};

const pieData = [
  { name: 'Bajo', value: mockDashboardMetrics.distribucion_riesgo.bajo, color: COLORS.green },
  { name: 'Medio', value: mockDashboardMetrics.distribucion_riesgo.medio, color: COLORS.yellow },
  { name: 'Alto', value: mockDashboardMetrics.distribucion_riesgo.alto, color: COLORS.red },
  { name: 'Critico', value: mockDashboardMetrics.distribucion_riesgo.critico, color: COLORS.purple },
];

const trendData = mockDashboardMetrics.tendencia.map((t) => ({
  ...t,
  fecha: t.fecha.slice(5), // MM-DD
}));

interface StatCardProps {
  icon: React.ElementType;
  value: string | number;
  label: string;
  trend?: 'up' | 'down';
  trendValue?: string;
  iconColor: string;
  iconBg: string;
}

function StatCard({ icon: Icon, value, label, trend, trendValue, iconColor, iconBg }: StatCardProps) {
  return (
    <Card className="stat-card border-border bg-card">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <span className="text-3xl font-bold text-foreground">{value.toLocaleString()}</span>
            <span className="text-sm text-muted-foreground">{label}</span>
          </div>
          <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl', iconBg)}>
            <Icon className={cn('h-5 w-5', iconColor)} />
          </div>
        </div>
        {trend && trendValue && (
          <div className="mt-3 flex items-center gap-1.5">
            {trend === 'up' ? (
              <TrendingUp className="h-4 w-4 text-synk-green" />
            ) : (
              <TrendingDown className="h-4 w-4 text-synk-red" />
            )}
            <span
              className={cn(
                'text-xs font-medium',
                trend === 'up' ? 'text-synk-green' : 'text-synk-red'
              )}
            >
              {trendValue}
            </span>
            <span className="text-xs text-muted-foreground">vs mes anterior</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface MiniStatProps {
  icon: React.ElementType;
  value: string;
  label: string;
  color: string;
}

function MiniStat({ icon: Icon, value, label, color }: MiniStatProps) {
  return (
    <Card className="stat-card border-border bg-card">
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-lg',
            color === 'cyan' && 'bg-primary/10',
            color === 'green' && 'bg-synk-green/10',
            color === 'red' && 'bg-synk-red/10'
          )}
        >
          <Icon
            className={cn(
              'h-5 w-5',
              color === 'cyan' && 'text-primary',
              color === 'green' && 'text-synk-green',
              color === 'red' && 'text-synk-red'
            )}
          />
        </div>
        <div>
          <p className="text-xl font-bold text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          SynkData Identity Intelligence Platform
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Panel ejecutivo de metricas de verificacion de identidad e inteligencia
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={FileText}
          value={mockDashboardMetrics.solicitudes_procesadas.toLocaleString()}
          label="Solicitudes Procesadas"
          trend="up"
          trendValue="+12.3%"
          iconColor="text-primary"
          iconBg="bg-primary/10"
        />
        <StatCard
          icon={ShieldCheck}
          value={mockDashboardMetrics.trust_score_promedio.toFixed(1)}
          label="Trust Score Promedio"
          trend="up"
          trendValue="+2.1"
          iconColor="text-synk-green"
          iconBg="bg-synk-green/10"
        />
        <StatCard
          icon={AlertTriangle}
          value={mockDashboardMetrics.alertas}
          label="Alertas"
          trend="down"
          trendValue="-8.5%"
          iconColor="text-synk-yellow"
          iconBg="bg-synk-yellow/10"
        />
        <StatCard
          icon={Gavel}
          value={mockDashboardMetrics.coincidencias_sancionatorias}
          label="Coincidencias Sancionatorias"
          trend="down"
          trendValue="-3.2%"
          iconColor="text-synk-red"
          iconBg="bg-synk-red/10"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Line chart - Tendencia de Solicitudes */}
        <Card className="border-border bg-card lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-foreground">
              Tendencia de Solicitudes
            </CardTitle>
            <p className="text-xs text-muted-foreground">Ultimos 30 dias</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis
                    dataKey="fecha"
                    tick={{ fill: '#94A3B8', fontSize: 11 }}
                    tickLine={false}
                    axisLine={{ stroke: '#1E293B' }}
                    interval={4}
                  />
                  <YAxis
                    tick={{ fill: '#94A3B8', fontSize: 11 }}
                    tickLine={false}
                    axisLine={{ stroke: '#1E293B' }}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: '#111827',
                      border: '1px solid #1E293B',
                      borderRadius: 8,
                      color: '#E2E8F0',
                      fontSize: 12,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="solicitudes"
                    name="Solicitudes"
                    stroke={COLORS.cyan}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: COLORS.cyan }}
                  />
                  <Line
                    type="monotone"
                    dataKey="aprobados"
                    name="Aprobados"
                    stroke={COLORS.green}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: COLORS.green }}
                  />
                  <Line
                    type="monotone"
                    dataKey="rechazados"
                    name="Rechazados"
                    stroke={COLORS.red}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: COLORS.red }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Pie chart - Distribucion de Riesgo */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-foreground">
              Distribucion de Riesgo
            </CardTitle>
            <p className="text-xs text-muted-foreground">Clasificacion de solicitudes</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="45%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    iconSize={8}
                    formatter={(value: string, entry) => {
                      const item = pieData.find((d) => d.name === value);
                      const total = pieData.reduce((s, d) => s + d.value, 0);
                      const pct = item ? ((item.value / total) * 100).toFixed(1) : '0';
                      return (
                        <span style={{ color: '#94A3B8', fontSize: 12 }}>
                          {value}{' '}
                          <span style={{ color: item?.color || '#94A3B8', fontWeight: 600 }}>
                            {pct}%
                          </span>
                        </span>
                      );
                    }}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: '#111827',
                      border: '1px solid #1E293B',
                      borderRadius: 8,
                      color: '#E2E8F0',
                      fontSize: 12,
                    }}
                    formatter={(value: number, name: string) => [
                      value.toLocaleString(),
                      name,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom mini stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MiniStat
          icon={CheckCircle2}
          value={mockDashboardMetrics.casos_aprobados.toLocaleString()}
          label="Casos Aprobados"
          color="green"
        />
        <MiniStat
          icon={XCircle}
          value={mockDashboardMetrics.casos_rechazados.toLocaleString()}
          label="Casos Rechazados"
          color="red"
        />
        <MiniStat
          icon={Percent}
          value={`${(
            (mockDashboardMetrics.casos_aprobados /
              (mockDashboardMetrics.casos_aprobados + mockDashboardMetrics.casos_rechazados)) *
            100
          ).toFixed(1)}%`}
          label="Tasa de Aprobacion"
          color="cyan"
        />
      </div>
    </div>
  );
}
