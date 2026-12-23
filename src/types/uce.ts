import React from 'react';

export type BusyNOTab =
  | 'hub'
  | 'dashboard'
  | 'pipeline'
  | 'leads'
  | 'clientes'
  | 'propostas'
  | 'relatorios'
  | 'agenda'
  | 'configuracoes';

export type UserRole = 'admin' | 'gestor' | 'vendedor';

export interface UCEModuleCard<
  TTab extends string = BusyNOTab,
  TRole extends string = UserRole,
> {
  id: TTab;
  code: string;          // Ex: "MOD-01"
  title: string;         // Ex: "Pipeline de Vendas"
  metric: string;        // Ex: "24 negócios"
  metricStyle: string;   // Classes Tailwind do badge
  tileClass: string;     // Gradiente fallback do card
  image: string;         // URL ou asset local fotorrealista
  icon: React.ReactNode; // Ícone compacto no rodapé
  roles: TRole[];        // Perfis com permissão de acesso
  keywords: string;      // Termos para filtro pela busca global
}

export type PipelineStage =
  | 'Prospecção'
  | 'Qualificação'
  | 'Proposta'
  | 'Negociação'
  | 'Fechado';

export interface Deal {
  id: string;
  title: string;
  company: string;
  value: number;
  stage: PipelineStage;
  owner: string;
  probability: number;
  closeDate: string;
  tag: string;
}

export interface Lead {
  id: string;
  name: string;
  role: string;
  company: string;
  email: string;
  phone: string;
  score: number;
  origin: 'Inbound' | 'LinkedIn' | 'Indicação' | 'Outbound' | 'Evento';
  temperature: 'Quente' | 'Morno' | 'Frio';
  estimatedValue: number;
  owner: string;
  lastContact: string;
}

export interface ClientAccount {
  id: string;
  company: string;
  segment: string;
  primaryContact: string;
  ltv: number;
  mrr: number;
  status: 'Ativo' | 'Em Expansão' | 'Risco';
  owner: string;
  lastInteraction: string;
  interactionsCount: number;
}

export interface Proposal {
  id: string;
  code: string;
  title: string;
  company: string;
  value: number;
  status: 'Pendente' | 'Enviada' | 'Em Revisão' | 'Assinada';
  sentAt: string;
  validUntil: string;
  owner: string;
}

export interface AgendaItem {
  id: string;
  time: string;
  title: string;
  company: string;
  type: 'Reunião' | 'Demo' | 'Follow-up' | 'Fechamento';
  owner: string;
}
