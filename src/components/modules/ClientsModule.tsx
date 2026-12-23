import React from 'react';
import { Building2, MessageSquare, UserCheck } from 'lucide-react';
import type { ClientAccount } from '../../types/uce';
import { formatBRL } from '../../data/mockData';

interface ClientsModuleProps {
  clients: ClientAccount[];
}

export const ClientsModule: React.FC<ClientsModuleProps> = ({ clients }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-slate-400">
            <th className="py-3 px-4">Empresa</th>
            <th className="py-3 px-4">Contato Principal</th>
            <th className="py-3 px-4">MRR</th>
            <th className="py-3 px-4">LTV</th>
            <th className="py-3 px-4">Interações</th>
            <th className="py-3 px-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10 text-xs">
          {clients.map((c) => (
            <tr key={c.id} className="hover:bg-white/[0.03] transition-colors">
              <td className="py-3.5 px-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/15 border border-teal-400/25 flex items-center justify-center text-teal-300">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">{c.company}</div>
                    <div className="text-[11px] text-slate-400">{c.segment}</div>
                  </div>
                </div>
              </td>
              <td className="py-3.5 px-4 text-slate-300">
                <div className="flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-slate-400" />
                  {c.primaryContact}
                </div>
              </td>
              <td className="py-3.5 px-4 font-mono text-sky-300">{formatBRL(c.mrr)}</td>
              <td className="py-3.5 px-4 font-mono font-semibold text-emerald-300">
                {formatBRL(c.ltv)}
              </td>
              <td className="py-3.5 px-4 text-slate-300">
                <div className="flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                  <span>{c.interactionsCount}</span>
                  <span className="text-[11px] text-slate-500">({c.lastInteraction})</span>
                </div>
              </td>
              <td className="py-3.5 px-4">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                    c.status === 'Ativo'
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                      : c.status === 'Em Expansão'
                      ? 'bg-sky-500/15 text-sky-300 border-sky-400/30'
                      : 'bg-rose-500/15 text-rose-300 border-rose-400/30'
                  }`}
                >
                  {c.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
