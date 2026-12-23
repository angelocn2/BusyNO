import React from 'react';
import { CalendarDays, Clock, Shield, Check } from 'lucide-react';
import type { AgendaItem, UserRole } from '../../types/uce';

export const AgendaModule: React.FC<{ items: AgendaItem[] }> = ({ items }) => {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="px-3 py-2 rounded-lg bg-sky-500/15 border border-sky-400/25 text-sky-300 font-mono text-xs font-semibold flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {item.time}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">{item.title}</h3>
              <p className="text-xs text-slate-400">
                {item.company} · Responsável: {item.owner}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/10 text-slate-200 flex items-center gap-1.5">
            <CalendarDays className="w-3 h-3 text-sky-400" />
            {item.type}
          </span>
        </div>
      ))}
    </div>
  );
};

export const SettingsModule: React.FC<{
  userRole: UserRole;
  onRoleChange: (r: UserRole) => void;
}> = ({ userRole, onRoleChange }) => {
  return (
    <div className="space-y-5 max-w-xl">
      <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Shield className="w-4 h-4 text-sky-400" />
          <span>Controle de Acesso (RBAC)</span>
        </div>
        <p className="text-xs text-slate-400">
          Alterne o perfil ativo para testar a visibilidade dinâmica dos módulos no Command Hub e no Dock.
        </p>
        <div className="grid grid-cols-3 gap-2">
          {(['admin', 'gestor', 'vendedor'] as UserRole[]).map((role) => (
            <button
              key={role}
              onClick={() => onRoleChange(role)}
              className={`px-3 py-2 rounded-lg text-xs font-medium border flex items-center justify-center gap-1.5 capitalize transition-all ${
                userRole === role
                  ? 'bg-sky-500/20 text-sky-300 border-sky-400/40'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {userRole === role && <Check className="w-3.5 h-3.5" />}
              {role}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
