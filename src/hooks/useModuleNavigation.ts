'use client';
import { useCallback } from 'react';
import { usePlatformStore } from '@/lib/store';
import { MODULE_REGISTRY, getModuleById, getModulesByGroup, type ModuleDefinition } from '@/config/modules';

export function useModuleNavigation() {
  const { activeModule, setActiveModule } = usePlatformStore();

  const navigateTo = useCallback((moduleId: string) => {
    const mod = getModuleById(moduleId);
    if (mod) setActiveModule(moduleId as any);
  }, [setActiveModule]);

  const currentModule = getModuleById(activeModule);
  const allModules = MODULE_REGISTRY;
  const coreModules = getModulesByGroup('core');
  const intelligenceModules = getModulesByGroup('intelligence');
  const engineModules = getModulesByGroup('engine');
  const platformModules = getModulesByGroup('platform');

  return {
    activeModule,
    currentModule,
    navigateTo,
    allModules,
    coreModules,
    intelligenceModules,
    engineModules,
    platformModules,
  };
}
