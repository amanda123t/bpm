import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('pt-BR').format(value)
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('pt-BR').format(new Date(date))
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes}min`
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (mins === 0) return `${hours}h`
  return `${hours}h ${mins}min`
}

export const COMPLEXITY_LABELS: Record<string, string> = {
  LOW: 'Baixa',
  MEDIUM: 'Média',
  HIGH: 'Alta',
}

export const MATURITY_LABELS: Record<string, string> = {
  INITIAL: 'Inicial',
  DEFINED: 'Definido',
  STANDARDIZED: 'Padronizado',
  OPTIMIZED: 'Otimizado',
}

export const IMPACT_LABELS: Record<string, string> = {
  LOW: 'Baixo',
  MEDIUM: 'Médio',
  HIGH: 'Alto',
  TRANSFORMATIONAL: 'Transformacional',
}

export const OPPORTUNITY_TYPE_LABELS: Record<string, string> = {
  STANDARDIZATION: 'Padronização',
  OPTIMIZATION: 'Otimização',
  AUTOMATION: 'Automação',
  PROCESS_REDESIGN: 'Redesenho',
  DIGITALIZATION: 'Digitalização',
  AI_USE: 'Uso de IA',
}

export const PIPELINE_STATUS_LABELS: Record<string, string> = {
  IDENTIFIED: 'Identificada',
  PRIORITIZED: 'Priorizada',
  IN_ANALYSIS: 'Em análise',
  IN_DEVELOPMENT: 'Em desenvolvimento',
  IN_DEPLOYMENT: 'Em implantação',
  COMPLETED: 'Concluída',
}

export const PROCESS_TYPE_LABELS: Record<string, string> = {
  OPERATIONAL: 'Operacional',
  SUPPORT: 'Suporte',
  STRATEGIC: 'Estratégico',
}

export const COMPANY_SIZE_LABELS: Record<string, string> = {
  MICRO: 'Micro',
  SMALL: 'Pequena',
  MEDIUM: 'Média',
  LARGE: 'Grande',
  ENTERPRISE: 'Enterprise',
}

export const PROJECT_STATUS_LABELS: Record<string, string> = {
  PROPOSAL: 'Proposta',
  ACTIVE: 'Ativo',
  PAUSED: 'Pausado',
  COMPLETED: 'Concluído',
  CANCELLED: 'Cancelado',
}

export const INDICATOR_TYPE_LABELS: Record<string, string> = {
  EFFICIENCY: 'Eficiência',
  QUALITY: 'Qualidade',
  TIME: 'Tempo',
  COST: 'Custo',
  RISK: 'Risco',
}

export const PROBLEM_LABELS: Record<string, string> = {
  REWORK: 'Retrabalho',
  MANUAL_ACTIVITIES: 'Atividades manuais',
  LACK_OF_STANDARDIZATION: 'Falta de padronização',
  PEOPLE_DEPENDENCY: 'Dependência de pessoas',
  OPERATIONAL_ERRORS: 'Erros operacionais',
  OPERATIONAL_RISK: 'Risco operacional',
}

export function calculatePriority(
  impact: string,
  complexity: string,
  estimatedCostReduction?: number | null,
  monthlyVolume?: number | null
): number {
  const impactScore = { LOW: 1, MEDIUM: 2, HIGH: 3, TRANSFORMATIONAL: 4 }[impact] ?? 1
  const complexityScore = { LOW: 3, MEDIUM: 2, HIGH: 1 }[complexity] ?? 1
  const costScore = estimatedCostReduction ? Math.min(estimatedCostReduction / 10000, 3) : 0
  const volumeScore = monthlyVolume ? Math.min(monthlyVolume / 1000, 3) : 0

  return Math.round((impactScore * 3 + complexityScore * 2 + costScore + volumeScore) * 10)
}

export const IMPACT_COLORS: Record<string, string> = {
  LOW: '#94a3b8',
  MEDIUM: '#f59e0b',
  HIGH: '#f97316',
  TRANSFORMATIONAL: '#8b5cf6',
}

export const STATUS_COLORS: Record<string, string> = {
  IDENTIFIED: '#94a3b8',
  PRIORITIZED: '#3b82f6',
  IN_ANALYSIS: '#f59e0b',
  IN_DEVELOPMENT: '#8b5cf6',
  IN_DEPLOYMENT: '#f97316',
  COMPLETED: '#22c55e',
}

export const OPPORTUNITY_COLORS: Record<string, string> = {
  STANDARDIZATION: '#3b82f6',
  OPTIMIZATION: '#10b981',
  AUTOMATION: '#8b5cf6',
  PROCESS_REDESIGN: '#f59e0b',
  DIGITALIZATION: '#06b6d4',
  AI_USE: '#ec4899',
}
