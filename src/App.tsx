import { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import type { BusyNOTab, Deal, PipelineStage, UserRole } from './types/uce';
import {
  INITIAL_AGENDA,
  INITIAL_CLIENTS,
  INITIAL_DEALS,
  INITIAL_LEADS,
  INITIAL_PROPOSALS,
} from './data/mockData';
import { TopMenuBar } from './components/TopMenuBar';
import { FloatingDock } from './components/FloatingDock';
import { CommandHub } from './components/CommandHub';
import { ModuleWindow } from './components/ModuleWindow';
import { DashboardModule } from './components/modules/DashboardModule';
import { PipelineModule } from './components/modules/PipelineModule';
import { LeadsModule } from './components/modules/LeadsModule';
import { ClientsModule } from './components/modules/ClientsModule';
import { ProposalsModule } from './components/modules/ProposalsModule';
import { ReportsModule } from './components/modules/ReportsModule';
import { AgendaModule, SettingsModule } from './components/modules/AgendaSettingsModule';

export function App() {
  const [activeTab, setActiveTab] = useState<BusyNOTab>('hub');
  const [userRole, setUserRole] = useState<UserRole>('admin');
  const [searchQuery, setSearchQuery] = useState('');
  const [deals, setDeals] = useState<Deal[]>(INITIAL_DEALS);
  const [aiOpen, setAiOpen] = useState(false);

  const handleMoveDeal = (dealId: string, newStage: PipelineStage) => {
    setDeals((prev) =>
      prev.map((d) =>
        d.id === dealId
          ? {
              ...d,
              stage: newStage,
              probability:
                newStage === 'Fechado'
                  ? 100
                  : newStage === 'Negociação'
                  ? 80
                  : newStage === 'Proposta'
                  ? 60
                  : newStage === 'Qualificação'
                  ? 40
                  : 20,
            }
          : d
      )
    );
  };

  const renderWorkspace = () => {
    switch (activeTab) {
      case 'hub':
        return (
          <CommandHub
            userRole={userRole}
            searchQuery={searchQuery}
            onSelectModule={setActiveTab}
          />
        );
      case 'dashboard':
        return (
          <ModuleWindow
            code="MOD-01"
            title="Command Hub / Dashboard"
            subtitle="Visão executiva, funil e metas do mês"
            onBackToHub={() => setActiveTab('hub')}
          >
            <DashboardModule deals={deals} onNavigate={setActiveTab} />
          </ModuleWindow>
        );
      case 'pipeline':
        return (
          <ModuleWindow
            code="MOD-02"
            title="Pipeline de Vendas"
            subtitle="Arraste os cards entre as etapas do funil"
            onBackToHub={() => setActiveTab('hub')}
          >
            <PipelineModule deals={deals} onMoveDeal={handleMoveDeal} />
          </ModuleWindow>
        );
      case 'leads':
        return (
          <ModuleWindow
            code="MOD-03"
            title="Leads & Oportunidades"
            subtitle="Contatos qualificados com score e origem"
            onBackToHub={() => setActiveTab('hub')}
          >
            <LeadsModule leads={INITIAL_LEADS} />
          </ModuleWindow>
        );
      case 'clientes':
        return (
          <ModuleWindow
            code="MOD-04"
            title="Clientes & Contas"
            subtitle="Carteira ativa, LTV e histórico de interações"
            onBackToHub={() => setActiveTab('hub')}
          >
            <ClientsModule clients={INITIAL_CLIENTS} />
          </ModuleWindow>
        );
      case 'propostas':
        return (
          <ModuleWindow
            code="MOD-05"
            title="Propostas & Contratos"
            subtitle="Acompanhamento de propostas enviadas e assinadas"
            onBackToHub={() => setActiveTab('hub')}
          >
            <ProposalsModule proposals={INITIAL_PROPOSALS} />
          </ModuleWindow>
        );
      case 'relatorios':
        return (
          <ModuleWindow
            code="MOD-06"
            title="Relatórios & Metas"
            subtitle="Conversão, ticket médio e ranking comercial"
            onBackToHub={() => setActiveTab('hub')}
          >
            <ReportsModule />
          </ModuleWindow>
        );
      case 'agenda':
        return (
          <ModuleWindow
            code="AGENDA"
            title="Agenda Comercial"
            subtitle="Próximas reuniões, demos e fechamentos"
            onBackToHub={() => setActiveTab('hub')}
          >
            <AgendaModule items={INITIAL_AGENDA} />
          </ModuleWindow>
        );
      case 'configuracoes':
        return (
          <ModuleWindow
            code="CONFIG"
            title="Preferências do Sistema"
            subtitle="Gerenciamento de perfil RBAC e workspace"
            onBackToHub={() => setActiveTab('hub')}
          >
            <SettingsModule userRole={userRole} onRoleChange={setUserRole} />
          </ModuleWindow>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen w-full tech-grid-bg text-slate-100 flex flex-col">
      {/* Barra de Menus Superior estilo macOS */}
      <TopMenuBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        userRole={userRole}
        onRoleChange={(role) => {
          setUserRole(role);
          if (role === 'vendedor' && (activeTab === 'relatorios' || activeTab === 'configuracoes')) {
            setActiveTab('hub');
          }
          if (role === 'gestor' && activeTab === 'configuracoes') {
            setActiveTab('hub');
          }
        }}
        onOpenAI={() => setAiOpen(true)}
      />

      {/* Área Principal (Workspace) */}
      <main className="flex-1 pt-12 transition-opacity duration-200">
        {renderWorkspace()}
      </main>

      {/* Dock Centralizado Flutuante estilo macOS */}
      <FloatingDock
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        userRole={userRole}
      />

      {/* Assistente IA Spotlight Popover */}
      {aiOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-[#071A2C]/95 border border-sky-400/30 shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sky-300 font-semibold text-sm">
                <Sparkles className="w-4 h-4" />
                <span>Assistente IA BusyNO</span>
              </div>
              <button
                onClick={() => setAiOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Resumo inteligente: Você tem <strong className="text-white">2 negócios em Negociação</strong> somando{' '}
              <strong className="text-emerald-300">R$ 232.000</strong> com fechamento previsto para esta semana.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setActiveTab('pipeline');
                  setAiOpen(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/30 text-xs text-sky-200"
              >
                Ir para Pipeline
              </button>
              <button
                onClick={() => {
                  setActiveTab('leads');
                  setAiOpen(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-xs text-slate-200"
              >
                Ver Leads Quentes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
