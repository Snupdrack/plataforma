'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FadeInUp, GlowCard, StaggerContainer, StaggerItem, PulseRing } from '@/components/animations/MotionComponents';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, ShieldCheck, ShieldAlert, ShieldX, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { mockRiskAssessment } from '@/lib/mock-data';
import type { RiskAssessment } from '@/lib/types';

function CircularGauge({ value, maxValue, label, color, size = 140 }: {
  value: number;
  maxValue: number;
  label: string;
  color: string;
  size?: number;
}) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = (animatedValue / maxValue) * 100;
  const offset = circumference - (percentage / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 200);
    return () => clearTimeout(timer);
  }, [value]);

  const glowColor = color === '#10B981'
    ? 'rgba(16,185,129,0.25)'
    : color === '#EF4444'
    ? 'rgba(239,68,68,0.25)'
    : 'rgba(245,158,11,0.25)';

  return (
    <div className="flex flex-col items-center gap-2">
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
              transition: 'stroke-dashoffset 1.5s ease-out',
              filter: `drop-shadow(0 0 8px ${glowColor})`,
            }}
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-3xl font-bold" style={{ color }}>
            {animatedValue}
          </span>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider">/ {maxValue}</span>
        </div>
      </div>
      <span className="text-sm font-medium text-slate-300">{label}</span>
    </div>
  );
}

export default function RiskIntelligence() {
  const data: RiskAssessment = mockRiskAssessment;

  const getRecommendationConfig = (rec: string) => {
    switch (rec) {
      case 'APPROVE':
        return { color: '#10B981', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', icon: ShieldCheck, label: 'APPROVE' };
      case 'REVIEW':
        return { color: '#F59E0B', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400', icon: AlertTriangle, label: 'REVIEW' };
      case 'REJECT':
        return { color: '#EF4444', bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', icon: ShieldX, label: 'REJECT' };
      default:
        return { color: '#F59E0B', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400', icon: AlertTriangle, label: rec };
    }
  };

  const recConfig = getRecommendationConfig(data.recommendation);
  const RecIcon = recConfig.icon;

  const getRiskFactorColor = (score: number) => {
    if (score === 0) return 'text-emerald-400';
    if (score <= 5) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getRiskBarColor = (score: number) => {
    if (score === 0) return 'bg-emerald-500';
    if (score <= 5) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <FadeInUp>
        <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
                <Shield className="h-5 w-5 text-purple-400" />
              </div>
              <div>
                <CardTitle className="text-white text-lg">Motor de Inteligencia de Riesgo</CardTitle>
              </div>
            </div>
          </CardHeader>
        </Card>
      </FadeInUp>

      {/* Gauges and Factors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trust Score */}
        <GlowCard glowColor="cyan">
          <CardContent className="pt-6 space-y-6">
            <div className="flex flex-col items-center">
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-400" />
                Trust Score
              </h3>
              <CircularGauge
                value={data.trust_score}
                maxValue={100}
                label="Confianza"
                color="#10B981"
              />
            </div>

            <StaggerContainer className="space-y-3" staggerDelay={0.08}>
              {data.trust_factors.map((factor, index) => (
                <StaggerItem key={index}>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-300">{factor.factor}</span>
                      <span className="text-emerald-400 font-mono font-semibold">+{factor.score}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-[#1E293B] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all duration-1000"
                          style={{ width: `${(factor.score / factor.weight) * 100}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-slate-500 w-8 text-right">w:{factor.weight}</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </CardContent>
        </GlowCard>

        {/* Risk Score */}
        <GlowCard glowColor="red">
          <CardContent className="pt-6 space-y-6">
            <div className="flex flex-col items-center">
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-red-400" />
                Risk Score
              </h3>
              <CircularGauge
                value={data.risk_score}
                maxValue={100}
                label="Riesgo"
                color={data.risk_score <= 20 ? '#10B981' : data.risk_score <= 50 ? '#F59E0B' : '#EF4444'}
              />
            </div>

            <StaggerContainer className="space-y-3" staggerDelay={0.08}>
              {data.risk_factors.map((factor, index) => (
                <StaggerItem key={index}>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-300">{factor.factor}</span>
                      <span className={`font-mono font-semibold ${getRiskFactorColor(factor.score)}`}>
                        {factor.score}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-[#1E293B] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ${getRiskBarColor(factor.score)}`}
                          style={{ width: `${Math.min((factor.score / 20) * 100, 100)}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-slate-500 w-8 text-right">w:{factor.weight}</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </CardContent>
        </GlowCard>
      </div>

      {/* Recommendation */}
      <GlowCard glowColor={data.recommendation === 'APPROVE' ? 'green' : data.recommendation === 'REJECT' ? 'red' : 'purple'}>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3">
              <PulseRing color={recConfig.color} size={10} />
            </div>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className={`inline-flex items-center gap-3 rounded-xl px-8 py-4 ${recConfig.bg} border ${recConfig.border}`}
            >
              <RecIcon className={`h-8 w-8 ${recConfig.text}`} />
              <span className={`text-3xl font-bold tracking-wider ${recConfig.text}`}>{recConfig.label}</span>
            </motion.div>

            <div className="w-full max-w-md">
              <pre className="rounded-lg bg-[#0B1120] border border-[#1E293B] p-4 text-sm font-mono text-slate-300 overflow-x-auto">
                {JSON.stringify({
                  trust_score: data.trust_score,
                  risk_score: data.risk_score,
                  recommendation: data.recommendation,
                }, null, 2)}
              </pre>
            </div>
          </div>
        </CardContent>
      </GlowCard>
    </div>
  );
}
