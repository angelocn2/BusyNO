import React, { useState } from 'react';
import { Calendar, User, GripVertical } from 'lucide-react';
import type { Deal, PipelineStage } from '../../types/uce';
import { formatBRL, PIPELINE_STAGES } from '../../data/mockData';

interface PipelineModuleProps {
  deals: Deal[];
  onMoveDeal: (dealId: string, newStage: PipelineStage) => void;
}

export const PipelineModule: React.FC<PipelineModuleProps> = ({ deals, onMoveDeal }) => {
  const [draggedDealId, setDraggedDealId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<PipelineStage | null>(null);

  const handleDragStart = (dealId: string) => {
    setDraggedDealId(dealId);
  };

  const handleDrop = (stage: PipelineStage) => {
    if (draggedDealId) {
      onMoveDeal(draggedDealId, stage);
    }
    setDraggedDealId(null);
    setDragOverStage(null);
  };

  return (
    <div className="overflow-x-auto pb-2">
      <div className="grid grid-cols-5 gap-3.5 min-w-[960px]">
        {PIPELINE_STAGES.map((stage) => {
          const stageDeals = deals.filter((d) => d.stage === stage);
          const stageTotal = stageDeals.reduce((sum, d) => sum + d.value, 0);
          const isOver = dragOverStage === stage;

          return (
            <div
              key={stage}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverStage(stage);
              }}
              onDragLeave={() => setDragOverStage(null)}
              onDrop={() => handleDrop(stage)}
              className={`rounded-xl p-3 border transition-colors min-h-[420px] flex flex-col ${
                isOver
                  ? 'bg-sky-500/15 border-sky-400/50'
                  : 'bg-white/[0.03] border-white/10'
              }`}
            >
              {/* Cabeçalho da Coluna */}
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
                <div>
                  <h3 className="text-xs font-semibold text-white">{stage}</h3>
                  <p className="text-[11px] font-mono text-sky-300 mt-0.5">
                    {formatBRL(stageTotal)}
                  </p>
                </div>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                  {stageDeals.length}
                </span>
              </div>

              {/* Cards Arrastáveis */}
              <div className="space-y-2.5 flex-1">
                {stageDeals.map((deal) => (
                  <div
                    key={deal.id}
                    draggable
                    onDragStart={() => handleDragStart(deal.id)}
                    className="group p-3 rounded-xl bg-[#0B2239]/90 border border-white/10 hover:border-sky-400/40 shadow-md cursor-grab active:cursor-grabbing transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-400/20">
                        {deal.tag}
                      </span>
                      <GripVertical className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300" />
                    </div>

                    <h4 className="text-xs font-semibold text-white mt-2 leading-snug">
                      {deal.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">{deal.company}</p>

                    <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
                      <span className="font-mono font-semibold text-emerald-300">
                        {formatBRL(deal.value)}
                      </span>
                      <span className="text-slate-400">{deal.probability}%</span>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {deal.owner.split(' ')[0]}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {deal.closeDate}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
