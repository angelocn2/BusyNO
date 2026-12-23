import React from 'react';
import { FileSignature, CheckCircle2, Clock, Send } from 'lucide-react';
import type { Proposal } from '../../types/uce';
import { formatBRL } from '../../data/mockData';

interface ProposalsModuleProps {
  proposals: Proposal[];
}

export const ProposalsModule: React.FC<ProposalsModuleProps> = ({ proposals }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {proposals.map((prop) => (
        <div
          key={prop.id}
          className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-violet-400/35 transition-all flex flex-col justify-between gap-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-violet-500/15 border border-violet-400/25 text-violet-300">
                <FileSignature className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] text-slate-400">{prop.code}</span>
                <h3 className="text-sm font-semibold text-white">{prop.title}</h3>
                <p className="text-xs text-slate-400">{prop.company}</p>
              </div>
            </div>

            <span
              className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                prop.status === 'Assinada'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
                  : prop.status === 'Pendente'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-400/30'
                  : 'bg-sky-500/20 text-sky-300 border-sky-400/30'
              }`}
            >
              {prop.status === 'Assinada' ? (
                <CheckCircle2 className="w-3 h-3" />
              ) : prop.status === 'Enviada' ? (
                <Send className="w-3 h-3" />
              ) : (
                <Clock className="w-3 h-3" />
              )}
              {prop.status}
            </span>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-400">Valor: </span>
              <span className="font-mono font-semibold text-emerald-300">
                {formatBRL(prop.value)}
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              Válida até <span className="text-slate-200">{prop.validUntil}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
