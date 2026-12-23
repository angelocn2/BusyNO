import React, { useState } from 'react';
import { Flame, Mail, Phone, Building2 } from 'lucide-react';
import type { Lead } from '../../types/uce';
import { formatBRL } from '../../data/mockData';

interface LeadsModuleProps {
  leads: Lead[];
}

export const LeadsModule: React.FC<LeadsModuleProps> = ({ leads }) => {
  const [filter, setFilter] = useState<'Todos' | 'Quente' | 'Morno'>('Todos');

  const filtered = leads.filter((l) => filter === 'Todos' || l.temperature === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {(['Todos', 'Quente', 'Morno'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === tab
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                  : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-400">{filtered.length} contatos qualificados</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((lead) => (
          <div
            key={lead.id}
            className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-sky-400/30 transition-all space-y-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white">{lead.name}</h3>
                <p className="text-xs text-slate-400">{lead.role}</p>
              </div>
              <span
                className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                  lead.temperature === 'Quente'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-400/30'
                    : 'bg-sky-500/20 text-sky-300 border-sky-400/30'
                }`}
              >
                <Flame className="w-3 h-3" />
                Score {lead.score}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Building2 className="w-3.5 h-3.5 text-sky-400" />
              <span className="font-medium">{lead.company}</span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-400">{lead.origin}</span>
            </div>

            <div className="space-y-1 text-[11px] text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="w-3 h-3" />
                <span>{lead.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3" />
                <span>{lead.phone}</span>
              </div>
            </div>

            <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="font-mono font-semibold text-emerald-300">
                {formatBRL(lead.estimatedValue)}
              </span>
              <span className="text-[11px] text-slate-400">{lead.lastContact}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
