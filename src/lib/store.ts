import { create } from 'zustand';
import type { ModuleId } from './types';

interface PlatformState {
  activeModule: ModuleId;
  sidebarCollapsed: boolean;
  setActiveModule: (module: ModuleId) => void;
  toggleSidebar: () => void;
}

export const usePlatformStore = create<PlatformState>((set) => ({
  activeModule: 'dashboard',
  sidebarCollapsed: false,
  setActiveModule: (module) => set({ activeModule: module }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
}));
