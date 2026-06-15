'use client';

import { usePlatformStore } from '@/lib/store';
import Sidebar from '@/components/platform/Sidebar';
import Dashboard from '@/components/platform/Dashboard';
import IdentityVerification from '@/components/platform/IdentityVerification';
import GovernmentIntelligence from '@/components/platform/GovernmentIntelligence';
import ComplianceIntelligence from '@/components/platform/ComplianceIntelligence';
import DigitalIdentity from '@/components/platform/DigitalIdentity';
import DigitalFootprint from '@/components/platform/DigitalFootprint';
import RelationshipIntelligence from '@/components/platform/RelationshipIntelligence';
import IdentityCorrelation from '@/components/platform/IdentityCorrelation';
import RiskIntelligence from '@/components/platform/RiskIntelligence';
import AIInvestigation from '@/components/platform/AIInvestigation';
import AnalyticsDashboard from '@/components/platform/AnalyticsDashboard';
import APIDocumentation from '@/components/platform/APIDocumentation';
import { GridBackground, ParticleField } from '@/components/animations/BackgroundEffects';
import { AnimatePresence, motion } from 'framer-motion';
import type { ModuleId } from '@/lib/types';

const moduleComponents: Record<ModuleId, React.ComponentType> = {
  dashboard: Dashboard,
  'identity-verification': IdentityVerification,
  'government-intelligence': GovernmentIntelligence,
  'compliance-intelligence': ComplianceIntelligence,
  'digital-identity': DigitalIdentity,
  'digital-footprint': DigitalFootprint,
  'relationship-intelligence': RelationshipIntelligence,
  'identity-correlation': IdentityCorrelation,
  'risk-intelligence': RiskIntelligence,
  'ai-investigation': AIInvestigation,
  analytics: AnalyticsDashboard,
  'api-docs': APIDocumentation,
};

export default function SynkDataPlatform() {
  const { activeModule, sidebarCollapsed } = usePlatformStore();
  const ActiveComponent = moduleComponents[activeModule];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0B1120] relative">
      {/* Animated Background Effects */}
      <GridBackground />
      <ParticleField />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main
        className={`flex-1 overflow-y-auto transition-all duration-300 relative z-10 ${
          sidebarCollapsed ? 'ml-16' : 'ml-64'
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModule}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="p-6 min-h-full"
          >
            <ActiveComponent />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
