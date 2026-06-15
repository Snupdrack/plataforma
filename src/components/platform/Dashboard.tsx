'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { motion } from 'framer-motion';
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
  Play,
  ArrowRight,
  Activity,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { mockDashboardMetrics } from '@/lib/mock-data';
import {
  FadeInUp,
  GlowCard,
  AnimatedCounter,
  StaggerContainer,
  StaggerItem,
  PulseRing,
} from '@/components/animations/MotionComponents';

// ── Color tokens ──────────────────────────────────────────
const COLORS = {
  cyan: '#00D4FF',
  green: '#10B981',
  red: '#EF4444',
  yellow: '#F59E0B',
  purple: '#8B5CF6',
};

// ── Chart data ────────────────────────────────────────────
const trendData = mockDashboardMetrics.tendencia.map((t) => ({
  ...t,
  fecha: t.fecha.slice(5), // MM-DD
}));

const pieData = [
  { name: 'Bajo', value: mockDashboardMetrics.distribucion_riesgo.bajo, color: COLORS.green },
  { name: 'Medio', value: mockDashboardMetrics.distribucion_riesgo.medio, color: COLORS.yellow },
  { name: 'Alto', value: mockDashboardMetrics.distribucion_riesgo.alto, color: COLORS.red },
  { name: 'Critico', value: mockDashboardMetrics.distribucion_riesgo.critico, color: COLORS.purple },
];

// ── Stat card definitions ─────────────────────────────────
const statCards = [
  {
    icon: FileText,
    value: mockDashboardMetrics.solicitudes_procesadas,
    label: 'Solicitudes Procesadas',
    trend: 'up' as const,
    trendValue: '+12.3%',
    glowColor: 'cyan' as const,
    iconColor: 'text-[#00D4FF]',
    iconBg: 'bg-[#00D4FF]/10',
  },
  {
    icon: ShieldCheck,
    value: mockDashboardMetrics.trust_score_promedio,
    label: 'Trust Score Promedio',
    trend: 'up' as const,
    trendValue: '+2.1',
    glowColor: 'green' as const,
    iconColor: 'text-[#10B981]',
    iconBg: 'bg-[#10B981]/10',
    suffix: '',
    decimals: 1,
  },
  {
    icon: AlertTriangle,
    value: mockDashboardMetrics.alertas,
    label: 'Alertas',
    trend: 'down' as const,
    trendValue: '-8.5%',
    glowColor: 'red' as const,
    iconColor: 'text-[#F59E0B]',
    iconBg: 'bg-[#F59E0B]/10',
  },
  {
    icon: Gavel,
    value: mockDashboardMetrics.coincidencias_sancionatorias,
    label: 'Coincidencias Sancionatorias',
    trend: 'down' as const,
    trendValue: '-3.2%',
    glowColor: 'red' as const,
    iconColor: 'text-[#EF4444]',
    iconBg: 'bg-[#EF4444]/10',
  },
];

// ── Bottom metric definitions ─────────────────────────────
const bottomMetrics = [
  {
    icon: CheckCircle2,
    value: mockDashboardMetrics.casos_aprobados,
    label: 'Casos Aprobados',
    color: COLORS.green,
    glowColor: 'green' as const,
  },
  {
    icon: XCircle,
    value: mockDashboardMetrics.casos_rechazados,
    label: 'Casos Rechazados',
    color: COLORS.red,
    glowColor: 'red' as const,
  },
  {
    icon: Percent,
    value: parseFloat(
      (
        (mockDashboardMetrics.casos_aprobados /
          (mockDashboardMetrics.casos_aprobados + mockDashboardMetrics.casos_rechazados)) *
        100
      ).toFixed(1)
    ),
    label: 'Tasa de Aprobacion',
    color: COLORS.cyan,
    glowColor: 'cyan' as const,
    suffix: '%',
  },
];

// ── Custom tooltip for charts ─────────────────────────────
function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="rounded-lg border border-[#1E293B] bg-[#0F172A]/95 px-4 py-3 shadow-xl backdrop-blur-sm">
      <p className="mb-1.5 text-xs font-medium text-[#94A3B8]">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 text-sm">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-[#CBD5E1]">{entry.name}:</span>
          <span className="font-semibold text-white">{entry.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

// ── Custom pie legend ─────────────────────────────────────
function PieLegend({ payload }: { payload?: Array<{ value: string; color: string }> }) {
  if (!payload) return null;
  const total = pieData.reduce((s, d) => s + d.value, 0);
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-2">
      {payload.map((entry, i) => {
        const item = pieData.find((d) => d.name === entry.value);
        const pct = item ? ((item.value / total) * 100).toFixed(1) : '0';
        return (
          <div key={i} className="flex items-center gap-1.5 text-xs">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-[#94A3B8]">{entry.value}</span>
            <span className="font-semibold" style={{ color: entry.color }}>
              {pct}%
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  DASHBOARD COMPONENT
// ══════════════════════════════════════════════════════════
export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      {/* ── HERO SECTION ──────────────────────────────── */}
      <FadeInUp delay={0}>
        <div className="relative -mx-6 -mt-6 h-[400px] w-[calc(100%+3rem)] overflow-hidden rounded-b-2xl">
          {/* Video Background */}
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://cdn.sanity.io/images/tr9rhao1/production/82e1718b486acee99e8cd28c5cbf1774dee68986-3218x1786.png?fm=webp&q=80&fit=crop"
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source
              src="https://cdn.sanity.io/files/tr9rhao1/production/e8f5d416345b8f44bcac49cfc6ea2bd9327f99ab.webm"
              type="video/webm"
            />
            <source
              src="https://cdn.sanity.io/files/tr9rhao1/production/0aa08441483c547aa517ff5e4feffe5fd4c04295.mp4"
              type="video/mp4"
            />
          </video>

          {/* Dark Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/80 via-[#0B1120]/60 to-[#0B1120]" />

          {/* Scan-line effect */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,212,255,0.1) 2px, rgba(0,212,255,0.1) 4px)',
            }}
          />

          {/* Hero Content */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
            {/* Live indicator */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mb-6 flex items-center gap-2"
            >
              <PulseRing color="#00D4FF" size={8} />
              <span className="text-xs font-medium tracking-widest text-[#00D4FF] uppercase">
                Plataforma Activa
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
            >
              <span className="bg-gradient-to-r from-white via-[#00D4FF] to-white bg-clip-text text-transparent">
                Agentic Identity
              </span>
              <br />
              <span className="text-white">Intelligence</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base"
            >
              La plataforma de verificacion de identidad, background checks, compliance e
              inteligencia de riesgo para Mexico y Latinoamerica
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4"
            >
              <button className="group inline-flex items-center gap-2 rounded-lg bg-[#00D4FF] px-6 py-3 text-sm font-semibold text-[#0B1120] shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all duration-300 hover:shadow-[0_0_50px_rgba(0,212,255,0.5)] hover:brightness-110">
                Iniciar Verificacion
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg border border-[#00D4FF]/30 px-6 py-3 text-sm font-semibold text-[#00D4FF] backdrop-blur-sm transition-all duration-300 hover:border-[#00D4FF]/60 hover:bg-[#00D4FF]/5 hover:shadow-[0_0_20px_rgba(0,212,255,0.1)]">
                <Play className="h-4 w-4" />
                Ver Demo
              </button>
            </motion.div>
          </div>
        </div>
      </FadeInUp>

      {/* ── STATS SECTION ─────────────────────────────── */}
      <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" staggerDelay={0.12}>
        {statCards.map((card, i) => (
          <StaggerItem key={i}>
            <GlowCard glowColor={card.glowColor} className="relative overflow-hidden">
              {/* Top accent line */}
              <div
                className="absolute left-0 top-0 h-[2px] w-full"
                style={{
                  background: `linear-gradient(90deg, transparent, ${card.iconColor === 'text-[#00D4FF]' ? COLORS.cyan : card.iconColor === 'text-[#10B981]' ? COLORS.green : card.iconColor === 'text-[#F59E0B]' ? COLORS.yellow : COLORS.red}, transparent)`,
                }}
              />

              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1.5">
                  <span className="text-3xl font-bold text-white">
                    <AnimatedCounter
                      value={card.value}
                      duration={2}
                      suffix={'suffix' in card ? (card as { suffix?: string }).suffix : ''}
                    />
                  </span>
                  <span className="text-sm text-[#94A3B8]">{card.label}</span>
                </div>
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.iconBg}`}>
                  <card.icon className={`h-5 w-5 ${card.iconColor}`} />
                </div>
              </div>

              {card.trend && card.trendValue && (
                <div className="mt-3 flex items-center gap-1.5">
                  {card.trend === 'up' ? (
                    <TrendingUp className="h-3.5 w-3.5 text-[#10B981]" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5 text-[#EF4444]" />
                  )}
                  <span
                    className={`text-xs font-medium ${
                      card.trend === 'up' ? 'text-[#10B981]' : 'text-[#EF4444]'
                    }`}
                  >
                    {card.trendValue}
                  </span>
                  <span className="text-xs text-[#64748B]">vs mes anterior</span>
                </div>
              )}
            </GlowCard>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* ── CHARTS SECTION ────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Area chart - Tendencia de Solicitudes */}
        <FadeInUp delay={0.2} className="lg:col-span-2">
          <GlowCard glowColor="cyan" className="relative overflow-hidden">
            {/* Top accent line */}
            <div
              className="absolute left-0 top-0 h-[2px] w-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${COLORS.cyan}, transparent)`,
              }}
            />
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-white">Tendencia de Solicitudes</h3>
                <p className="text-xs text-[#64748B]">Ultimos 30 dias</p>
              </div>
              <Badge variant="outline" className="border-[#00D4FF]/20 text-[#00D4FF]">
                <Activity className="mr-1 h-3 w-3" />
                En vivo
              </Badge>
            </div>
            <div className="mt-4 h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="gradSolicitudes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={COLORS.cyan} stopOpacity={0.3} />
                      <stop offset="100%" stopColor={COLORS.cyan} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradAprobados" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={COLORS.green} stopOpacity={0.25} />
                      <stop offset="100%" stopColor={COLORS.green} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradRechazados" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={COLORS.red} stopOpacity={0.2} />
                      <stop offset="100%" stopColor={COLORS.red} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="fecha"
                    tick={{ fill: '#64748B', fontSize: 11 }}
                    tickLine={false}
                    axisLine={{ stroke: '#1E293B' }}
                    interval={4}
                  />
                  <YAxis
                    tick={{ fill: '#64748B', fontSize: 11 }}
                    tickLine={false}
                    axisLine={{ stroke: '#1E293B' }}
                  />
                  <RechartsTooltip content={<ChartTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="solicitudes"
                    name="Solicitudes"
                    stroke={COLORS.cyan}
                    strokeWidth={2}
                    fill="url(#gradSolicitudes)"
                    dot={false}
                    activeDot={{ r: 4, fill: COLORS.cyan, strokeWidth: 0 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="aprobados"
                    name="Aprobados"
                    stroke={COLORS.green}
                    strokeWidth={2}
                    fill="url(#gradAprobados)"
                    dot={false}
                    activeDot={{ r: 4, fill: COLORS.green, strokeWidth: 0 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="rechazados"
                    name="Rechazados"
                    stroke={COLORS.red}
                    strokeWidth={2}
                    fill="url(#gradRechazados)"
                    dot={false}
                    activeDot={{ r: 4, fill: COLORS.red, strokeWidth: 0 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlowCard>
        </FadeInUp>

        {/* Donut chart - Distribucion de Riesgo */}
        <FadeInUp delay={0.35}>
          <GlowCard glowColor="purple" className="relative overflow-hidden">
            {/* Top accent line */}
            <div
              className="absolute left-0 top-0 h-[2px] w-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${COLORS.purple}, transparent)`,
              }}
            />
            <div>
              <h3 className="text-base font-semibold text-white">Distribucion de Riesgo</h3>
              <p className="text-xs text-[#64748B]">Clasificacion de solicitudes</p>
            </div>
            <div className="mt-4 h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="42%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend content={<PieLegend />} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      border: '1px solid #1E293B',
                      borderRadius: 8,
                      color: '#E2E8F0',
                      fontSize: 12,
                    }}
                    formatter={(value: number, name: string) => [value.toLocaleString(), name]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </GlowCard>
        </FadeInUp>
      </div>

      {/* ── BOTTOM METRICS ROW ────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {bottomMetrics.map((metric, i) => (
          <FadeInUp key={i} delay={0.15 * (i + 1)}>
            <GlowCard glowColor={metric.glowColor} className="relative overflow-hidden">
              {/* Left accent bar */}
              <div
                className="absolute left-0 top-0 h-full w-[3px]"
                style={{ backgroundColor: metric.color }}
              />
              <div className="flex items-center gap-4 pl-2">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${metric.color}15` }}
                >
                  <metric.icon className="h-6 w-6" style={{ color: metric.color }} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    <AnimatedCounter
                      value={metric.value}
                      duration={2}
                      suffix={metric.suffix ?? ''}
                    />
                  </p>
                  <p className="text-xs text-[#94A3B8]">{metric.label}</p>
                </div>
              </div>
            </GlowCard>
          </FadeInUp>
        ))}
      </div>
    </div>
  );
}
