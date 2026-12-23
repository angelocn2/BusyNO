import React from 'react';
import { TrendingUp, Target, DollarSign, Award, ArrowUpRight } from 'lucide-react';
import type { Deal, BusyNOTab } from '../../types/uce';
import { formatBRL, PIPELINE_STAGES } from '../../data/mockData';

interface DashboardModuleProps {
  deals: Deal[];
  onNavigate: (tab: BusyNOTab) => void;
}

export const DashboardModule: React.FC<DashboardModuleProps> = ({ deals, onNavigate }) => {
  const totalPipeline = deals.reduce((acc, d) => acc + d.value, 0);
  const closedWon = deals
    .filter((d) => d.stage === 'Fechado')
    .reduce((acc, d) => acc + d.value, 0);
  const weightedForecast = deals.reduce((acc, d) => acc + d.value * (d.probability / 100), 0);
  const monthlyGoal = 600000;
  const goalProgress = Math.min(100, Math.round((weightedForecast / monthlyGoal) * 100));

  return (
    <div className="space-y-6">
      {/* KPIs Executivos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Receita Prevista (Mês)</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white">{formatBRL(weightedForecast)}</div>
          <div className="mt-1 text-[11px] text-emerald-400 flex items-center gap-1">
            <ArrowUpRight className="w-3 h-3" /> +18,4% vs mês anterior
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Pipeline Total Ativo</span>
            <DollarSign className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold text-white">{formatBRL(totalPipeline)}</div>
          <div className="mt-1 text-[11px] text-slate-400">{deals.length} negócios em andamento</div>
        </div>

        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Fechado Ganho</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white">{formatBRL(closedWon)}</div>
          <div className="mt-1 text-[11px] text-amber-300">2 contratos assinados esta semana</div>
        </div>

        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Meta do Mês ({formatBRL(monthlyGoal)})</span>
            <Target className="w-4 h-4 text-violet-400" />
          </div>
          <div className="text-2xl font-bold text-white">{goalProgress}%</div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${goalProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Funil Visual de Vendas */}
      <div className="p-5 rounded-xl bg-white/5 border border-white/10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Funil Visual de Conversão</h3>
            <p className="text-xs text-slate-400">Distribuição de receita por etapa do Pipeline</p>
          </div>
          <button
            onClick={() => onNavigate('pipeline')}
            className="text-xs text-sky-400 hover:text-sky-300 font-medium"
          >
            Abrir Kanban →
          </button>
        </div>

        <div className="space-y-3">
          {PIPELINE_STAGES.map((stage, idx) => {
            const stageDeals = deals.filter((d) => d.stage === stage);
            const stageValue = stageDeals.reduce((sum, d) => sum + d.value, 0);
            const pct = totalPipeline > 0 ? Math.max(8, Math.round((stageValue / totalPipeline) * 100)) : 0;

            return (
              <div key={stage} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-200 font-medium">
                    {idx + 1}. {stage} ({stageDeals.length})
                  </span>
                  <span className="text-slate-300 font-mono">{formatBRL(stageValue)}</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-400 transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
