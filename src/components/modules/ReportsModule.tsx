import React from 'react';
import { Award, BarChart3, TrendingUp } from 'lucide-react';
import { formatBRL } from '../../data/mockData';

const SALES_RANKING = [
  { name: 'Lucas Mendes', deals: 11, revenue: 312000, conversion: 36 },
  { name: 'Camila Rocha', deals: 8, revenue: 218000, conversion: 31 },
  { name: 'Rafael Costa', deals: 5, revenue: 151000, conversion: 26 },
];

export const ReportsModule: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Taxa de Conversão Global</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white">31,4%</div>
          <p className="text-[11px] text-emerald-400 mt-1">+4,2% acima da meta Q4</p>
        </div>

        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Ticket Médio</span>
            <BarChart3 className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-bold text-white">{formatBRL(84625)}</div>
          <p className="text-[11px] text-slate-400 mt-1">Ciclo médio de 22 dias</p>
        </div>

        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Líder do Mês</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white">Lucas Mendes</div>
          <p className="text-[11px] text-amber-300 mt-1">11 negócios fechados</p>
        </div>
      </div>

      {/* Ranking de Vendas */}
      <div className="p-5 rounded-xl bg-white/5 border border-white/10">
        <h3 className="text-sm font-semibold text-white mb-4">Ranking de Performance Comercial</h3>
        <div className="space-y-4">
          {SALES_RANKING.map((rep, idx) => (
            <div key={rep.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-white">
                  #{idx + 1} {rep.name} · <span className="text-slate-400">{rep.deals} negócios</span>
                </span>
                <span className="font-mono text-emerald-300">
                  {formatBRL(rep.revenue)} ({rep.conversion}% conv.)
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-violet-400"
                  style={{ width: `${Math.round((rep.revenue / 350000) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
