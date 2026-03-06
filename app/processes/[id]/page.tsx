'use client'

import { use, useState } from 'react'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { mockProcesses, mockOpportunities, mockIndicators } from '@/lib/mock-data'
import {
  formatCurrency,
  formatMinutes,
  PROCESS_TYPE_LABELS,
  COMPLEXITY_LABELS,
  MATURITY_LABELS,
  PROBLEM_LABELS,
  OPPORTUNITY_TYPE_LABELS,
  IMPACT_LABELS,
  PIPELINE_STATUS_LABELS,
  STATUS_COLORS,
  OPPORTUNITY_COLORS,
  IMPACT_COLORS,
  INDICATOR_TYPE_LABELS,
} from '@/lib/utils'
import {
  GitBranch,
  ArrowLeft,
  Plus,
  Edit,
  Users,
  Clock,
  BarChart3,
  Zap,
  AlertTriangle,
  FileText,
  Target,
  TrendingUp,
  CheckCircle,
  XCircle,
  Upload,
} from 'lucide-react'
import Link from 'next/link'
import { SimpleLineChart } from '@/components/charts/line-chart'
import { AnalysisPanel } from '@/components/processes/analysis-panel'
import { OpportunityModal } from '@/components/opportunities/opportunity-modal'

type TabType = 'overview' | 'analysis' | 'opportunities' | 'indicators'

export default function ProcessDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const process = mockProcesses.find((p) => p.id === id) || mockProcesses[0]
  const opportunities = mockOpportunities.filter((o) => o.processId === process.id || o.processId === '1')
  const indicators = mockIndicators.filter((i) => i.processId === process.id || i.processId === '1')
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  const [showOppModal, setShowOppModal] = useState(false)

  const tabs: { id: TabType; label: string }[] = [
    { id: 'overview', label: 'Visão Geral' },
    { id: 'analysis', label: 'Análise' },
    { id: 'opportunities', label: `Oportunidades (${opportunities.length})` },
    { id: 'indicators', label: `Indicadores (${indicators.length})` },
  ]

  return (
    <div className="animate-fade-in">
      <Topbar
        title={process.name}
        subtitle={`${process.clientName} · ${process.area}`}
        actions={
          <div className="flex items-center gap-2">
            <Link href="/processes">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
            </Link>
            <Button variant="outline" size="sm">
              <Upload className="w-4 h-4" />
              BPMN
            </Button>
            <Button size="sm">
              <Edit className="w-4 h-4" />
              Editar
            </Button>
          </div>
        }
      />

      {/* Tabs */}
      <div className="border-b border-slate-200 bg-white px-6">
        <div className="flex gap-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-5">
        {activeTab === 'overview' && (
          <>
            {/* Header stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Volume Mensal', value: process.monthlyVolume?.toLocaleString('pt-BR') || '—', icon: BarChart3, color: '#6366f1', bg: 'bg-indigo-50' },
                { label: 'Tempo Médio', value: process.avgExecutionTime ? formatMinutes(process.avgExecutionTime) : '—', icon: Clock, color: '#0ea5e9', bg: 'bg-sky-50' },
                { label: 'Pessoas', value: process.peopleInvolved || '—', icon: Users, color: '#f59e0b', bg: 'bg-amber-50' },
                { label: 'Oportunidades', value: opportunities.length, icon: Zap, color: '#8b5cf6', bg: 'bg-purple-50' },
              ].map((kpi) => {
                const Icon = kpi.icon
                return (
                  <Card key={kpi.label}>
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl ${kpi.bg} flex items-center justify-center shrink-0`}>
                        <Icon className="w-4 h-4" style={{ color: kpi.color }} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">{kpi.label}</p>
                        <p className="text-lg font-bold text-slate-900">{kpi.value}</p>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Informações do Processo</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                    <div>
                      <p className="text-slate-400 text-xs">Tipo</p>
                      <Badge variant="secondary">{PROCESS_TYPE_LABELS[process.type]}</Badge>
                    </div>
                    <div>
                      <p className="text-slate-400 text-xs">Versão</p>
                      <p className="font-medium text-slate-800">{process.version}</p>
                    </div>
                    {process.macroProcess && (
                      <div>
                        <p className="text-slate-400 text-xs">Macroprocesso</p>
                        <p className="font-medium text-slate-800">{process.macroProcess}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-slate-400 text-xs">Área</p>
                      <p className="font-medium text-slate-800">{process.area}</p>
                    </div>
                  </div>

                  {process.systemsUsed && process.systemsUsed.length > 0 && (
                    <div className="pt-3 border-t border-slate-50">
                      <p className="text-xs text-slate-400 mb-2">Sistemas utilizados</p>
                      <div className="flex flex-wrap gap-1.5">
                        {process.systemsUsed.map((s) => (
                          <span key={s} className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Níveis de Maturidade</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-500">Padronização</span>
                      <span className="font-medium text-blue-600">{process.standardizationLevel}%</span>
                    </div>
                    <Progress value={process.standardizationLevel || 0} color="#3b82f6" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-500">Automação</span>
                      <span className="font-medium text-purple-600">{process.automationLevel}%</span>
                    </div>
                    <Progress value={process.automationLevel || 0} color="#8b5cf6" />
                  </div>
                  {process.analysis && (
                    <>
                      <div className="pt-3 border-t border-slate-50">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-slate-500">Complexidade</span>
                          <Badge variant={
                            process.analysis.complexity === 'HIGH' ? 'danger' :
                            process.analysis.complexity === 'MEDIUM' ? 'warning' : 'success'
                          }>
                            {COMPLEXITY_LABELS[process.analysis.complexity]}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-500">Maturidade</span>
                        <Badge variant="info">
                          {MATURITY_LABELS[process.analysis.maturity]}
                        </Badge>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-500">Risco Operacional</span>
                          <span className="font-medium text-red-600">{process.analysis.riskScore}/100</span>
                        </div>
                        <Progress
                          value={process.analysis.riskScore || 0}
                          color={
                            (process.analysis.riskScore || 0) > 75 ? '#ef4444' :
                            (process.analysis.riskScore || 0) > 50 ? '#f97316' : '#f59e0b'
                          }
                        />
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {activeTab === 'analysis' && (
          <AnalysisPanel process={process} />
        )}

        {activeTab === 'opportunities' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <Button onClick={() => setShowOppModal(true)}>
                <Plus className="w-4 h-4" />
                Nova Oportunidade
              </Button>
            </div>
            <div className="space-y-3">
              {opportunities.map((o) => (
                <Card key={o.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div
                          className="w-2 h-2 rounded-full shrink-0 mt-1.5"
                          style={{ backgroundColor: STATUS_COLORS[o.status] }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-slate-900">{o.title}</p>
                          <div className="flex flex-wrap gap-2 mt-1.5">
                            <span
                              className="text-xs px-2 py-0.5 rounded font-medium text-white"
                              style={{ backgroundColor: OPPORTUNITY_COLORS[o.type] }}
                            >
                              {OPPORTUNITY_TYPE_LABELS[o.type]}
                            </span>
                            <Badge variant={
                              o.impact === 'TRANSFORMATIONAL' ? 'purple' :
                              o.impact === 'HIGH' ? 'danger' :
                              o.impact === 'MEDIUM' ? 'warning' : 'default'
                            }>
                              {IMPACT_LABELS[o.impact]}
                            </Badge>
                            <span className="text-xs text-slate-400">
                              {PIPELINE_STATUS_LABELS[o.status]}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        {o.estimatedCostReduction && (
                          <p className="text-sm font-bold text-emerald-600">
                            {formatCurrency(o.estimatedCostReduction)}
                          </p>
                        )}
                        {o.estimatedHourReduction && (
                          <p className="text-xs text-slate-400">{o.estimatedHourReduction}h/ano</p>
                        )}
                      </div>
                    </div>
                    {o.progress > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-50">
                        <div className="flex justify-between text-xs text-slate-400 mb-1">
                          <span>Progresso</span>
                          <span>{o.progress}%</span>
                        </div>
                        <Progress value={o.progress} color="#22c55e" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'indicators' && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <Button>
                <Plus className="w-4 h-4" />
                Novo Indicador
              </Button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {indicators.map((ind) => (
                <Card key={ind.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{ind.name}</CardTitle>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {INDICATOR_TYPE_LABELS[ind.type]} · {ind.unit}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-900">
                          {ind.currentValue}
                        </p>
                        {ind.target && (
                          <p className="text-xs text-slate-400">
                            Meta: {ind.target} {ind.unit}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <SimpleLineChart
                      data={ind.values.map((v) => ({ name: v.month, value: v.value }))}
                      target={ind.target || undefined}
                      unit={ind.unit || undefined}
                      color="#6366f1"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {showOppModal && (
        <OpportunityModal processId={process.id} onClose={() => setShowOppModal(false)} />
      )}
    </div>
  )
}
