'use client';
import { useState, useEffect } from 'react';

interface ProviderStatusMap {
  mexicoKyc: boolean;
  openSanctions: boolean;
  mexicoCompliance: boolean;
  hibp: boolean;
  hunter: boolean;
  numverify: boolean;
  linkedin: boolean;
  neo4j: boolean;
  openai: boolean;
  biometrics: boolean;
  osint: boolean;
  redis: boolean;
  smtp: boolean;
}

export function useProviderStatus() {
  const [status, setStatus] = useState<ProviderStatusMap | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/provider-status')
      .then(res => res.json())
      .then(data => {
        setStatus(data);
        setLoading(false);
      })
      .catch(() => {
        // If API fails, show all as not configured
        setStatus({
          mexicoKyc: false, openSanctions: false, mexicoCompliance: false,
          hibp: false, hunter: false, numverify: false, linkedin: false,
          neo4j: false, openai: false, biometrics: false, osint: false,
          redis: false, smtp: false,
        });
        setLoading(false);
      });
  }, []);

  return { status, loading };
}
