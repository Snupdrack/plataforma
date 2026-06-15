'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PulseRing } from '@/components/animations/MotionComponents';
import {
  LayoutDashboard,
  Shield,
  Building2,
  Scale,
  Wifi,
  Globe,
  Network,
  Link2,
  AlertTriangle,
  Brain,
  BarChart3,
  Code2,
  ChevronsLeft,
  ChevronsRight,
  ChevronLeft,
} from 'lucide-react';
import { usePlatformStore } from '@/lib/store';
import type { ModuleId } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface NavEntry {
  id: ModuleId;
  label: string;
  icon: React.ElementType;
  badge?: string;
}

interface NavGroup {
  title: string;
  items: NavEntry[];
}

const navGroups: NavGroup[] = [
  {
    title: 'Core',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'identity-verification', label: 'Identity Verification', icon: Shield },
      { id: 'government-intelligence', label: 'Government Intelligence', icon: Building2 },
      { id: 'compliance-intelligence', label: 'Compliance Intelligence', icon: Scale },
    ],
  },
  {
    title: 'Inteligencia',
    items: [
      { id: 'digital-identity', label: 'Digital Identity', icon: Wifi },
      { id: 'digital-footprint', label: 'Digital Footprint', icon: Globe },
      { id: 'relationship-intelligence', label: 'Relationship Intelligence', icon: Network },
      { id: 'identity-correlation', label: 'Identity Correlation', icon: Link2 },
    ],
  },
  {
    title: 'Motores',
    items: [
      { id: 'risk-intelligence', label: 'Risk Intelligence', icon: AlertTriangle, badge: '3' },
      { id: 'ai-investigation', label: 'AI Investigation', icon: Brain },
    ],
  },
  {
    title: 'Plataforma',
    items: [
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
      { id: 'api-docs', label: 'API Docs', icon: Code2 },
    ],
  },
];

export default function Sidebar() {
  const { activeModule, setActiveModule, sidebarCollapsed, toggleSidebar } =
    usePlatformStore();

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          'relative flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300 ease-in-out',
          sidebarCollapsed ? 'w-16' : 'w-64'
        )}
      >
        {/* Brand */}
        <motion.div
          className="flex h-16 items-center gap-3 border-b border-sidebar-border px-4"
          layout
          transition={{ duration: 0.3 }}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          {!sidebarCollapsed && (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col overflow-hidden"
              >
                <span className="text-sm font-bold text-sidebar-foreground tracking-wide">
                  SynkData
                </span>
                <span className="text-[10px] text-muted-foreground leading-tight truncate">
                  Identity Intelligence Platform
                </span>
              </motion.div>
            </AnimatePresence>
          )}
        </motion.div>

        {/* Navigation */}
        <ScrollArea className="flex-1 px-2 py-3">
          <nav className="flex flex-col gap-1">
            {navGroups.map((group, gi) => (
              <React.Fragment key={group.title}>
                {gi > 0 && (
                  <Separator className="my-2 bg-sidebar-border opacity-50" />
                )}
                {!sidebarCollapsed && (
                  <span className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {group.title}
                  </span>
                )}
                {sidebarCollapsed && gi > 0 && <div className="h-2" />}
                {group.items.map((item) => {
                  const isActive = activeModule === item.id;
                  const Icon = item.icon;

                  const button = (
                    <motion.button
                      key={item.id}
                      onClick={() => setActiveModule(item.id)}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.3 }}
                      className={cn(
                        'group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150',
                        sidebarCollapsed && 'justify-center px-0',
                        isActive
                          ? 'bg-primary/10 text-primary shadow-sm shadow-primary/10'
                          : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                      )}
                    >
                      <Icon
                        className={cn(
                          'h-[18px] w-[18px] shrink-0 transition-colors',
                          isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-sidebar-accent-foreground'
                        )}
                      />
                      {!sidebarCollapsed && (
                        <span className="truncate">{item.label}</span>
                      )}
                      {!sidebarCollapsed && item.badge && (
                        <span
                          className={cn(
                            'ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold',
                            isActive
                              ? 'bg-primary/20 text-primary'
                              : 'bg-destructive/10 text-destructive'
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                      {!sidebarCollapsed && isActive && (
                        <span className="ml-auto flex items-center gap-1">
                          <PulseRing color="hsl(var(--primary))" size={6} />
                        </span>
                      )}
                    </motion.button>
                  );

                  if (sidebarCollapsed) {
                    return (
                      <Tooltip key={item.id}>
                        <TooltipTrigger asChild>{button}</TooltipTrigger>
                        <TooltipContent side="right" className="font-medium">
                          {item.label}
                          {item.badge && (
                            <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive/10 px-1 text-[10px] font-bold text-destructive">
                              {item.badge}
                            </span>
                          )}
                        </TooltipContent>
                      </Tooltip>
                    );
                  }

                  return button;
                })}
              </React.Fragment>
            ))}
          </nav>
        </ScrollArea>

        {/* Collapse toggle */}
        <div className="border-t border-sidebar-border p-2">
          <motion.button
            onClick={toggleSidebar}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            {sidebarCollapsed ? (
              <ChevronsRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronsLeft className="h-4 w-4" />
                <span>Colapsar</span>
              </>
            )}
          </motion.button>
        </div>
      </aside>
    </TooltipProvider>
  );
}
