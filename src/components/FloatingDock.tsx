import React from 'react';
import {
  LayoutGrid,
  Kanban,
  Flame,
  Building2,
  FileSignature,
  CalendarDays,
  BarChart3,
  Settings,
} from 'lucide-react';
import type { BusyNOTab, UserRole } from '../types/uce';

interface FloatingDockProps {
  activeTab: BusyNOTab;
  onSelectTab: (tab: BusyNOTab) => void;
  userRole: UserRole;
}

interface DockItem {
  id: BusyNOTab;
  label: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

const DOCK_ITEMS: DockItem[] = [
  {
    id: 'hub',
    label: 'Hub UCE',
    icon: <LayoutGrid className="w-5 h-5" />,
    roles: ['admin', 'gestor', 'vendedor'],
  },
  {
    id: 'pipeline',
    label: 'Pipeline',
    icon: <Kanban className="w-5 h-5" />,
    roles: ['admin', 'gestor', 'vendedor'],
  },
  {
    id: 'leads',
    label: 'Leads',
    icon: <Flame className="w-5 h-5" />,
    roles: ['admin', 'gestor', 'vendedor'],
  },
  {
    id: 'clientes',
    label: 'Clientes',
    icon: <Building2 className="w-5 h-5" />,
    roles: ['admin', 'gestor', 'vendedor'],
  },
  {
    id: 'propostas',
    label: 'Propostas',
    icon: <FileSignature className="w-5 h-5" />,
    roles: ['admin', 'gestor', 'vendedor'],
  },
  {
    id: 'agenda',
    label: 'Agenda',
    icon: <CalendarDays className="w-5 h-5" />,
    roles: ['admin', 'gestor', 'vendedor'],
  },
  {
    id: 'relatorios',
    label: 'Relatórios',
    icon: <BarChart3 className="w-5 h-5" />,
    roles: ['admin', 'gestor'],
  },
  {
    id: 'configuracoes',
    label: 'Configurações',
    icon: <Settings className="w-5 h-5" />,
    roles: ['admin'],
  },
];

export const FloatingDock: React.FC<FloatingDockProps> = ({
  activeTab,
  onSelectTab,
  userRole,
}) => {
  const visibleItems = DOCK_ITEMS.filter((item) => item.roles.includes(userRole));

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#071A2C]/75 backdrop-blur-xl ring-1 ring-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
        {visibleItems.map((item) => {
          const isActive = activeTab === item.id || (item.id === 'hub' && activeTab === 'dashboard');
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              title={item.label}
              className="group relative flex flex-col items-center justify-center p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-200 hover:scale-125 hover:-translate-y-1.5"
            >
              {/* Tooltip macOS */}
              <span className="pointer-events-none absolute -top-9 px-2.5 py-1 rounded-lg bg-[#071A2C]/95 border border-white/15 text-[11px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
                {item.label}
              </span>

              <div
                className={`transition-colors ${
                  isActive ? 'text-sky-400' : 'text-slate-300 group-hover:text-white'
                }`}
              >
                {item.icon}
              </div>

              {/* Indicador luminoso abaixo do módulo ativo */}
              <span
                className={`mt-1 w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)] scale-100'
                    : 'bg-transparent scale-0'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
