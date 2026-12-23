import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Sparkles,
  SlidersHorizontal,
  Bell,
  RefreshCw,
  Shield,
  Command,
  Check,
  X,
  Info,
  Settings,
  LayoutGrid,
  LogOut,
} from 'lucide-react';
import type { BusyNOTab, UserRole } from '../types/uce';

interface TopMenuBarProps {
  activeTab: BusyNOTab;
  onSelectTab: (tab: BusyNOTab) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  userRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onOpenAI: () => void;
}

const TAB_LABELS: Record<BusyNOTab, string> = {
  hub: 'Command Hub UCE',
  dashboard: 'MOD-01 · Command Hub / Dashboard',
  pipeline: 'MOD-02 · Pipeline de Vendas',
  leads: 'MOD-03 · Leads & Oportunidades',
  clientes: 'MOD-04 · Clientes & Contas',
  propostas: 'MOD-05 · Propostas & Contratos',
  relatorios: 'MOD-06 · Relatórios & Metas',
  agenda: 'Agenda Comercial',
  configuracoes: 'Preferências do Sistema',
};

const ROLE_LABELS: Record<UserRole, { label: string; badge: string }> = {
  admin: { label: 'Admin', badge: 'bg-sky-500/20 text-sky-300 border-sky-400/30' },
  gestor: { label: 'Gestor', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30' },
  vendedor: { label: 'Vendedor', badge: 'bg-amber-500/20 text-amber-300 border-amber-400/30' },
};

export const TopMenuBar: React.FC<TopMenuBarProps> = ({
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  userRole,
  onRoleChange,
  onOpenAI,
}) => {
  const [openMenu, setOpenMenu] = useState<'brand' | 'control' | 'role' | null>(null);
  const [now, setNow] = useState(new Date());
  const [highContrast, setHighContrast] = useState(false);
  const [autoSync, setAutoSync] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formattedTime = now.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const formattedDate = now.toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });

  return (
    <header
      ref={menuRef}
      className="fixed top-0 left-0 right-0 z-50 h-9 px-3 flex items-center justify-between bg-[#071A2C]/80 backdrop-blur-md border-b border-white/10 text-xs select-none"
    >
      {/* Lado Esquerdo: Menu BusyNO + Menus Contextuais */}
      <div className="flex items-center gap-1">
        <div className="relative">
          <button
            onClick={() => setOpenMenu(openMenu === 'brand' ? null : 'brand')}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md hover:bg-white/10 transition-colors font-semibold text-white"
          >
            <span className="w-4 h-4 rounded bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-[10px] font-bold shadow-sm">
              B
            </span>
            <span>BusyNO</span>
          </button>

          {openMenu === 'brand' && (
            <div className="absolute left-0 top-8 w-52 rounded-xl bg-[#0B2239]/95 backdrop-blur-xl border border-white/15 shadow-2xl py-1.5 text-slate-200 z-50">
              <button
                onClick={() => {
                  setOpenMenu(null);
                }}
                className="w-full px-3 py-1.5 text-left hover:bg-sky-500/20 flex items-center gap-2"
              >
                <Info className="w-3.5 h-3.5 text-sky-400" />
                <span>Sobre o BusyNO</span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('configuracoes');
                  setOpenMenu(null);
                }}
                className="w-full px-3 py-1.5 text-left hover:bg-sky-500/20 flex items-center gap-2"
              >
                <Settings className="w-3.5 h-3.5 text-slate-400" />
                <span>Preferências...</span>
              </button>
              <div className="my-1 border-t border-white/10" />
              <button
                onClick={() => {
                  onSelectTab('hub');
                  setOpenMenu(null);
                }}
                className="w-full px-3 py-1.5 text-left hover:bg-sky-500/20 flex items-center gap-2"
              >
                <LayoutGrid className="w-3.5 h-3.5 text-emerald-400" />
                <span>Voltar ao Hub UCE</span>
              </button>
              <div className="my-1 border-t border-white/10" />
              <button
                onClick={() => setOpenMenu(null)}
                className="w-full px-3 py-1.5 text-left hover:bg-rose-500/20 text-rose-300 flex items-center gap-2"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sair</span>
              </button>
            </div>
          )}
        </div>

        <nav className="hidden md:flex items-center gap-0.5 text-slate-300">
          {['Arquivo', 'Vendas', 'Visualizar', 'Janela', 'Ajuda'].map((item) => (
            <button
              key={item}
              onClick={() => {
                if (item === 'Vendas') onSelectTab('pipeline');
                if (item === 'Visualizar') onSelectTab('hub');
              }}
              className="px-2.5 py-1 rounded-md hover:bg-white/10 hover:text-white transition-colors"
            >
              {item}
            </button>
          ))}
        </nav>
      </div>

      {/* Centro: Título do Módulo ou Busca Global Spotlight */}
      <div className="flex items-center gap-2 max-w-md w-full mx-4 justify-center">
        {activeTab === 'hub' ? (
          <div className="relative w-full max-w-xs">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Spotlight UCE: buscar módulos..."
              className="w-full h-6 pl-8 pr-12 rounded-md bg-white/8 border border-white/10 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-400/60 focus:bg-white/12 transition-all"
            />
            {searchQuery ? (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-3 h-3" />
              </button>
            ) : (
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 flex items-center gap-0.5 pointer-events-none">
                <Command className="w-2.5 h-2.5" />K
              </span>
            )}
          </div>
        ) : (
          <div className="px-3 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-200 font-medium truncate">
            {TAB_LABELS[activeTab]}
          </div>
        )}
      </div>

      {/* Lado Direito: Central de Controle, Assistente IA, RBAC, Relógio */}
      <div className="flex items-center gap-1.5">
        {/* Assistente IA */}
        <button
          onClick={onOpenAI}
          title="Assistente IA BusyNO"
          className="flex items-center gap-1 px-2 py-1 rounded-md bg-gradient-to-r from-sky-500/20 to-indigo-500/20 hover:from-sky-500/30 hover:to-indigo-500/30 border border-sky-400/25 text-sky-200 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 text-sky-300" />
          <span className="hidden sm:inline font-medium">IA</span>
        </button>

        {/* Central de Controle */}
        <div className="relative">
          <button
            onClick={() => setOpenMenu(openMenu === 'control' ? null : 'control')}
            title="Central de Controle"
            className="p-1.5 rounded-md hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>

          {openMenu === 'control' && (
            <div className="absolute right-0 top-8 w-64 rounded-xl bg-[#0B2239]/95 backdrop-blur-xl border border-white/15 shadow-2xl p-3 text-slate-200 z-50 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <span>Central de Controle</span>
                <span className="flex items-center gap-1 text-emerald-400 normal-case">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Online
                </span>
              </div>
              <button
                onClick={() => setAutoSync(!autoSync)}
                className="w-full flex items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <RefreshCw className={`w-3.5 h-3.5 text-sky-400 ${autoSync ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
                  <span>Sincronização CRM</span>
                </span>
                <span className="text-[11px] text-sky-300">{autoSync ? 'Ativa' : 'Pausada'}</span>
              </button>
              <button
                onClick={() => setHighContrast(!highContrast)}
                className="w-full flex items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Bell className="w-3.5 h-3.5 text-amber-400" />
                  <span>Alertas em Tempo Real</span>
                </span>
                <span className="text-[11px] text-amber-300">{highContrast ? 'Silencioso' : '3 novos'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Seletor Rápido de Perfil / RBAC */}
        <div className="relative">
          <button
            onClick={() => setOpenMenu(openMenu === 'role' ? null : 'role')}
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[11px] font-medium transition-colors ${ROLE_LABELS[userRole].badge}`}
          >
            <Shield className="w-3 h-3" />
            <span>{ROLE_LABELS[userRole].label}</span>
          </button>

          {openMenu === 'role' && (
            <div className="absolute right-0 top-8 w-48 rounded-xl bg-[#0B2239]/95 backdrop-blur-xl border border-white/15 shadow-2xl py-1.5 text-slate-200 z-50">
              <div className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Perfil RBAC Ativo
              </div>
              {(['admin', 'gestor', 'vendedor'] as UserRole[]).map((role) => (
                <button
                  key={role}
                  onClick={() => {
                    onRoleChange(role);
                    setOpenMenu(null);
                  }}
                  className="w-full px-3 py-1.5 text-left hover:bg-white/10 flex items-center justify-between"
                >
                  <span>{ROLE_LABELS[role].label}</span>
                  {userRole === role && <Check className="w-3.5 h-3.5 text-sky-400" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Relógio e Data discretos */}
        <div className="hidden sm:flex items-center gap-1.5 pl-1.5 text-slate-300 font-medium tabular-nums">
          <span className="capitalize">{formattedDate}</span>
          <span>{formattedTime}</span>
        </div>
      </div>
    </header>
  );
};
