import React from 'react';
import {
  TrendingUp,
  Kanban,
  Flame,
  Building2,
  FileSignature,
  BarChart3,
  SearchX,
} from 'lucide-react';
import type { BusyNOTab, UCEModuleCard, UserRole } from '../types/uce';

interface CommandHubProps {
  userRole: UserRole;
  searchQuery: string;
  onSelectModule: (tab: BusyNOTab) => void;
}

export const UCE_MODULES: UCEModuleCard<BusyNOTab, UserRole>[] = [
  {
    id: 'dashboard',
    code: 'MOD-01',
    title: 'Command Hub / Dashboard',
    metric: 'R$ 482k/mês',
    metricStyle: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    tileClass: 'bg-gradient-to-br from-sky-900 via-[#071A2C] to-emerald-950',
    image: '/assets/cards/mod-01.png',
    icon: <TrendingUp className="w-4 h-4 text-emerald-300" />,
    roles: ['admin', 'gestor', 'vendedor'],
    keywords: 'dashboard executivo funil metas receita prevista mod-01 hub',
  },
  {
    id: 'pipeline',
    code: 'MOD-02',
    title: 'Pipeline de Vendas',
    metric: '24 negócios',
    metricStyle: 'bg-sky-500/20 text-sky-300 border-sky-400/30',
    tileClass: 'bg-gradient-to-br from-indigo-900 via-[#071A2C] to-sky-950',
    image: '/assets/cards/mod-02.png',
    icon: <Kanban className="w-4 h-4 text-sky-300" />,
    roles: ['admin', 'gestor', 'vendedor'],
    keywords: 'pipeline kanban vendas negocios prospeccao qualificacao proposta negociacao fechado mod-02',
  },
  {
    id: 'leads',
    code: 'MOD-03',
    title: 'Leads & Oportunidades',
    metric: '18 quentes',
    metricStyle: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    tileClass: 'bg-gradient-to-br from-amber-900/70 via-[#071A2C] to-orange-950',
    image: '/assets/cards/mod-03.png',
    icon: <Flame className="w-4 h-4 text-amber-300" />,
    roles: ['admin', 'gestor', 'vendedor'],
    keywords: 'leads oportunidades contatos qualificados score origem quentes mod-03',
  },
  {
    id: 'clientes',
    code: 'MOD-04',
    title: 'Clientes & Contas',
    metric: '142 ativos',
    metricStyle: 'bg-teal-500/20 text-teal-300 border-teal-400/30',
    tileClass: 'bg-gradient-to-br from-teal-900 via-[#071A2C] to-cyan-950',
    image: '/assets/cards/mod-04.png',
    icon: <Building2 className="w-4 h-4 text-teal-300" />,
    roles: ['admin', 'gestor', 'vendedor'],
    keywords: 'clientes contas empresas carteira historico interacoes ltv mrr mod-04',
  },
  {
    id: 'propostas',
    code: 'MOD-05',
    title: 'Propostas & Contratos',
    metric: '7 pendentes',
    metricStyle: 'bg-violet-500/20 text-violet-300 border-violet-400/30',
    tileClass: 'bg-gradient-to-br from-violet-900 via-[#071A2C] to-indigo-950',
    image: '/assets/cards/mod-05.png',
    icon: <FileSignature className="w-4 h-4 text-violet-300" />,
    roles: ['admin', 'gestor', 'vendedor'],
    keywords: 'propostas contratos assinaturas pendentes enviadas gerador mod-05',
  },
  {
    id: 'relatorios',
    code: 'MOD-06',
    title: 'Relatórios & Metas',
    metric: '31% conv.',
    metricStyle: 'bg-rose-500/20 text-rose-300 border-rose-400/30',
    tileClass: 'bg-gradient-to-br from-fuchsia-900/70 via-[#071A2C] to-slate-950',
    image: '/assets/cards/mod-06.png',
    icon: <BarChart3 className="w-4 h-4 text-rose-300" />,
    roles: ['admin', 'gestor'],
    keywords: 'relatorios metas graficos conversao ticket medio ranking vendas mod-06',
  },
];

export const CommandHub: React.FC<CommandHubProps> = ({
  userRole,
  searchQuery,
  onSelectModule,
}) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredModules = UCE_MODULES.filter((mod) => {
    const hasRole = mod.roles.includes(userRole);
    if (!hasRole) return false;
    if (!normalizedQuery) return true;
    return (
      mod.keywords.toLowerCase().includes(normalizedQuery) ||
      mod.title.toLowerCase().includes(normalizedQuery) ||
      mod.code.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-24">
      {/* Cabeçalho discreto do Command Hub */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-sky-400/80">
            User Cards Experience · UCE
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Command Hub BusyNO
          </h1>
        </div>
        <p className="text-xs text-slate-400">
          {filteredModules.length} {filteredModules.length === 1 ? 'módulo disponível' : 'módulos disponíveis'} para{' '}
          <span className="text-sky-300 font-medium capitalize">{userRole}</span>
        </p>
      </div>

      {/* Grid responsivo centralizado (máx. 6 a 9 cards) */}
      {filteredModules.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 rounded-2xl bg-[#071A2C]/60 border border-white/10 backdrop-blur-md text-center">
          <SearchX className="w-10 h-10 text-slate-500 mb-3" />
          <p className="text-sm font-medium text-slate-200">
            Nenhum módulo encontrado para &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Tente buscar por pipeline, leads, clientes, propostas ou relatórios.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((mod) => (
            <button
              key={mod.id}
              onClick={() => onSelectModule(mod.id)}
              className={`group relative h-56 sm:h-60 w-full overflow-hidden rounded-xl text-left transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-sky-400/60 ring-1 ring-inset ring-white/15 dock-tile-3d-lg ${mod.tileClass}`}
            >
              {/* 1. Camada Base: Render 3D Fotorrealista */}
              <img
                src={mod.image}
                alt={mod.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />

              {/* 2. Color Grading */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071A2C]/90 via-transparent to-[#071A2C]/60 pointer-events-none" />

              {/* 3. Camada Especular (Vidro/3D) */}
              <div className="absolute inset-0 ring-1 ring-inset ring-white/15 rounded-xl pointer-events-none" />

              {/* 4. Top Scrim (card-scrim-top): Código monoespaçado + badge métrica */}
              <div className="absolute top-0 left-0 right-0 p-3.5 flex items-center justify-between card-scrim-top">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-200/90 bg-black/30 px-2 py-0.5 rounded border border-white/10">
                  {mod.code}
                </span>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border backdrop-blur-sm ${mod.metricStyle}`}
                >
                  {mod.metric}
                </span>
              </div>

              {/* 5. Bottom Scrim (card-scrim-bottom): Ícone compacto + título centralizado */}
              <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-center gap-2 card-scrim-bottom">
                <span className="p-1.5 rounded-lg bg-white/10 border border-white/15 backdrop-blur-sm">
                  {mod.icon}
                </span>
                <h2 className="text-sm sm:text-base font-semibold text-white tracking-tight text-center drop-shadow">
                  {mod.title}
                </h2>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
