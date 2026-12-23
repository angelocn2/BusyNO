import React from 'react';
import { ArrowLeft, LayoutGrid } from 'lucide-react';

interface ModuleWindowProps {
  code: string;
  title: string;
  subtitle?: string;
  onBackToHub: () => void;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export const ModuleWindow: React.FC<ModuleWindowProps> = ({
  code,
  title,
  subtitle,
  onBackToHub,
  actions,
  children,
}) => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-24">
      <div className="rounded-2xl bg-[#071A2C]/80 backdrop-blur-xl border border-white/15 shadow-[0_24px_60px_rgba(3,12,24,0.85)] overflow-hidden">
        {/* Cabeçalho da Janela macOS */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-white/10 bg-white/[0.03] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            {/* Traffic Lights */}
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                onClick={onBackToHub}
                title="Fechar e voltar ao Hub"
                className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-400 transition-colors"
              />
              <span className="w-3 h-3 rounded-full bg-amber-400/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
            </div>

            {/* Botão Fixo Menu UCE / Voltar ao Hub */}
            <button
              onClick={onBackToHub}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-medium text-sky-200 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <LayoutGrid className="w-3.5 h-3.5 text-sky-400" />
              <span>Menu UCE</span>
            </button>

            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-400/25">
                {code}
              </span>
              <div>
                <h2 className="text-sm sm:text-base font-semibold text-white leading-tight">
                  {title}
                </h2>
                {subtitle && (
                  <p className="text-[11px] text-slate-400">{subtitle}</p>
                )}
              </div>
            </div>
          </div>

          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>

        {/* Conteúdo do Módulo */}
        <div className="p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
};
