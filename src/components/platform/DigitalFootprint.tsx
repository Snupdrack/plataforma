'use client';

import { useState, useCallback } from 'react';
import {
  Globe,
  Footprints,
  Briefcase,
  Activity,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Users,
  Code2,
  Building2,
  Radar,
  Search,
  TrendingUp,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { mockSocialProfiles, mockDigitalScore } from '@/lib/mock-data';
import type { SocialProfile, DigitalPresenceScore } from '@/lib/types';

const activityColors: Record<string, { bg: string; text: string; border: string }> = {
  alta: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  media: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/30' },
  baja: { bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-gray-500/30' },
};

const platformIcons: Record<string, React.ElementType> = {
  LinkedIn: Briefcase,
  GitHub: Code2,
  GitLab: Code2,
  'X (Twitter)': Globe,
  Facebook: Users,
  Instagram: Globe,
  Reddit: Globe,
  TikTok: Globe,
  Telegram: Globe,
  Discord: Globe,
  Medium: Globe,
  'Dev.to': Code2,
};

function SocialProfileCard({ profile }: { profile: SocialProfile }) {
  const Icon = platformIcons[profile.platform] || Globe;
  const activity = profile.activity || 'baja';
  const colors = activityColors[activity];

  return (
    <div
      className={`rounded-lg border p-3 transition-all ${
        profile.found
          ? 'border-[#1E293B] bg-[#0B1120]/60 hover:border-cyan-500/30 hover:bg-[#0B1120]/80'
          : 'border-[#1E293B]/50 bg-[#0B1120]/30 opacity-50'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex size-9 shrink-0 items-center justify-center rounded-md ${
            profile.found ? 'bg-cyan-500/10' : 'bg-gray-500/10'
          }`}
        >
          <Icon className={`size-4 ${profile.found ? 'text-cyan-400' : 'text-gray-500'}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <p className={`text-sm font-medium ${profile.found ? 'text-gray-200' : 'text-gray-500'}`}>
              {profile.platform}
            </p>
            {profile.found ? (
              <CheckCircle2 className="size-3.5 text-emerald-400" />
            ) : (
              <XCircle className="size-3.5 text-gray-500" />
            )}
          </div>
          {profile.found && (
            <div className="mt-1 flex items-center gap-2">
              {profile.followers !== undefined && (
                <span className="text-xs text-gray-400">{profile.followers.toLocaleString()} seguidores</span>
              )}
              <Badge className={`${colors.bg} ${colors.text} ${colors.border} text-[10px] px-1.5 py-0`}>
                {activity}
              </Badge>
            </div>
          )}
          {profile.found && profile.url && (
            <a
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-cyan-400/70 hover:text-cyan-300 truncate block mt-0.5 flex items-center gap-0.5"
            >
              {profile.url}
              <ExternalLink className="size-2.5 shrink-0" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function CircularScore({ score }: { score: DigitalPresenceScore }) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score.presence_score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative size-40">
        <svg className="size-full -rotate-90" viewBox="0 0 120 120">
          {/* Background ring */}
          <circle cx="60" cy="60" r="54" fill="none" stroke="#1E293B" strokeWidth="8" />
          {/* Score ring */}
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="url(#scoreGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-white font-mono">{score.presence_score}</span>
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">Score</span>
        </div>
      </div>

      {/* Breakdown */}
      <div className="mt-4 w-full space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400 flex items-center gap-2">
            <Users className="size-3.5 text-cyan-400" />
            Social Profiles
          </span>
          <span className="font-mono text-cyan-400">{score.social_profiles}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400 flex items-center gap-2">
            <Code2 className="size-3.5 text-emerald-400" />
            Developer Profiles
          </span>
          <span className="font-mono text-emerald-400">{score.developer_profiles}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400 flex items-center gap-2">
            <Building2 className="size-3.5 text-purple-400" />
            Business Presence
          </span>
          {score.business_presence ? (
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs">
              <CheckCircle2 className="size-3 mr-1" />
              Detectado
            </Badge>
          ) : (
            <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30 text-xs">
              No detectado
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}

const professionalItems = [
  { label: 'Portfolio', found: true },
  { label: 'Sitio Web', found: true },
  { label: 'Dominio Propio', found: true },
  { label: 'Empresa Detectada', found: true },
  { label: 'Actividad Profesional', found: true },
];

export default function DigitalFootprint() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanned, setScanned] = useState(false);

  const handleScan = useCallback(() => {
    setIsScanning(true);
    setScanProgress(0);
    setScanned(false);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setScanned(true);
          return 100;
        }
        return prev + 4;
      });
    }, 60);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-[#1E293B] bg-[#111827] shadow-none">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-500/10">
                <Footprints className="size-5 text-emerald-400" />
              </div>
              <div>
                <CardTitle className="text-lg text-gray-100">Digital Footprint Intelligence</CardTitle>
                <CardDescription className="text-gray-400">
                  Analisis de huella digital y presencia online
                </CardDescription>
              </div>
            </div>
            <Button
              onClick={handleScan}
              disabled={isScanning}
              className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
            >
              <Radar className="size-4" />
              {isScanning ? 'Escaneando...' : 'Escanear Huella Digital'}
            </Button>
          </div>
        </CardHeader>
        {isScanning && (
          <CardContent>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-gray-400">
                <span>Escaneando huella digital...</span>
                <span>{scanProgress}%</span>
              </div>
              <Progress value={scanProgress} className="h-2 bg-[#1E293B] [&>[data-slot=progress-indicator]]:bg-emerald-500" />
            </div>
          </CardContent>
        )}
      </Card>

      {(!scanned && !isScanning) && (
        <div className="flex flex-col items-center justify-center py-16 text-gray-500">
          <Footprints className="size-16 mb-4 opacity-20" />
          <p className="text-sm">Presione Escanear Huella Digital para iniciar el analisis</p>
        </div>
      )}

      {isScanning && (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <div className="size-14 mb-3 animate-pulse rounded-full border-2 border-emerald-500/50 border-t-transparent" />
          <p className="text-sm">Descubriendo presencia digital...</p>
        </div>
      )}

      {scanned && (
        <>
          {/* Social Discovery Engine */}
          <Card className="border-[#1E293B] bg-[#111827] shadow-none">
            <CardHeader>
              <CardTitle className="text-base text-gray-200 flex items-center gap-2">
                <Globe className="size-4 text-cyan-400" />
                Social Discovery Engine
              </CardTitle>
              <CardDescription>
                Perfiles sociales detectados en {mockSocialProfiles.filter((p) => p.found).length} de {mockSocialProfiles.length} plataformas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {mockSocialProfiles.map((profile) => (
                  <SocialProfileCard key={profile.platform} profile={profile} />
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Professional Presence */}
            <Card className="border-[#1E293B] bg-[#111827] shadow-none">
              <CardHeader>
                <CardTitle className="text-base text-gray-200 flex items-center gap-2">
                  <Briefcase className="size-4 text-purple-400" />
                  Professional Presence
                </CardTitle>
                <CardDescription>Indicadores de presencia profesional detectados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {professionalItems.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-lg border border-[#1E293B] bg-[#0B1120]/60 p-3"
                    >
                      <span className="text-sm text-gray-300">{item.label}</span>
                      {item.found ? (
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="size-4 text-emerald-400" />
                          <span className="text-xs text-emerald-400">Detectado</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <XCircle className="size-4 text-gray-500" />
                          <span className="text-xs text-gray-500">No detectado</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Digital Presence Score */}
            <Card className="border-[#1E293B] bg-[#111827] shadow-none">
              <CardHeader>
                <CardTitle className="text-base text-gray-200 flex items-center gap-2">
                  <TrendingUp className="size-4 text-cyan-400" />
                  Digital Presence Score
                </CardTitle>
                <CardDescription>Puntuacion de presencia digital global</CardDescription>
              </CardHeader>
              <CardContent>
                <CircularScore score={mockDigitalScore} />
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
