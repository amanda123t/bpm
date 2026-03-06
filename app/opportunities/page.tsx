'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { mockOpportunities } from '@/lib/mock-data'
import {
  formatCurrency,
  OPPORTUNITY_TYPE_LABELS,
  IMPACT_LABELS,
  PIPELINE_STATUS_LABELS,
  COMPLEXITY_LABELS,
  STATUS_COLORS,
  OPPORTUNITY_COLORS,
  IMPACT_COLORS,
} from '@/lib/utils'
import {
  Lightbulb,
  Plus,
  Search,
  DollarSign,
  Clock,
  TrendingUp,
  ArrowUpDown,
} from 'lucide-react'
import { OpportunityModal } from '@/components/opportunities/opportunity-modal'

export default function OpportunitiesPage() {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [impactFilter, setImpactFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [sortBy, setSortBy] = useState<'priority' | 'savings' | 'effort'>('priority')

  const filtered = mockOpportunities
    .filter((o) => {
      const matchSearch = !search || o.title.toLowerCase().includes(search.toLowerCase()) || o.processName.toLowerCase().includes(search.toLowerCase())
      const matchType = typeFilter === 'all' || o.type === typeFilter
      const matchImpact = impactFilter === 'all' || o.impact === impactFilter
      return matchSearch && matchType && matchImpact
    })
    .sort((a, b) => {
      if (sortBy === 'priority') return (b.priority || 0) - (a.priority || 0)
      if (sortBy === 'savings') return (b.estimatedCostReduction || 0) - (a.estimatedCostReduction || 0)
      return (a.effortEstimate || 999) - (b.effortEstimate || 999)
    })

  const totalSavings = filtered.reduce((acc, o) => acc + (o.estimatedCostReduction || 0), 0)
  const totalHours = filtered.reduce((acc, o) => acc + (o.estimatedHourReduction || 0), 0)

  return (
    <div className="animate-fade-in">
      <Topbar
        title="Oportunidades"
        subtitle={`${mockOpportunities.length} oportunidades identificadas`}
        actions={
          <Button onClick={() => setShowModal(true)}>
            <Plus className="w-4 h-4" />
            Nova Oportunidade
          </Button>
        }
      />

      <div className="p-6 space-y-5">
        {/* Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Card><CardContent className="p-4">
            <p className="text-xs text-slate-500">Total</p>
            <p className="text-xl font-bold text-slate-900">{mockOpportunities.length}</p>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <p className="text-xs text-slate-500">Economia potencial</p>
            <p className="text-lg font-bold text-emerald-600">{formatCurrency(totalSavings)}</p>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <p className="text-xs text-slate-500">Horas reduzidas</p>
            <p className="text-xl font-bold text-sky-600">{totalHours.toLocaleString('pt-BR')}h</p>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <p className="text-xs text-slate-500">Concluídas</p>
            <p className="text-xl font-bold text-purple-600">
              {mockOpportunities.filter((o) => o.status === 'COMPLETED').length}
            </p>
          </CardContent></Card>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-52 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar oportunidades..."
              className="w-full pl-8 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">Todos os tipos</option>
            <option value="AUTOMATION">Automação</option>
            <option value="OPTIMIZATION">Otimização</option>
            <option value="STANDARDIZATION">Padronização</option>
            <option value="DIGITALIZATION">Digitalização</option>
            <option value="PROCESS_REDESIGN">Redesenho</option>
            <option value="AI_USE">Uso de IA</option>
          </select>

          <select
            value={impactFilter}
            onChange={(e) => setImpactFilter(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">Todos os impactos</option>
            <option value="TRANSFORMATIONAL">Transformacional</option>
            <option value="HIGH">Alto</option>
            <option value="MEDIUM">Médio</option>
            <option value="LOW">Baixo</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'priority' | 'savings' | 'effort')}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="priority">Ordenar: Prioridade</option>
            <option value="savings">Ordenar: Economia</option>
            <option value="effort">Ordenar: Menor Esforço</option>
          </select>
        </div>

        {/* Opportunities list */}
        <div className="space-y-3">
          {filtered.map((o, index) => (
            <Card key={o.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  {/* Priority badge */}
                  <div className="flex flex-col items-center gap-1 shrink-0 w-10 mt-0.5">
                    <span className="text-xs font-bold text-slate-400">#{index + 1}</span>
                    {o.priority && (
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                        style={{
                          backgroundColor: o.priority > 85 ? '#8b5cf6' : o.priority > 70 ? '#f97316' : '#64748b'
                        }}
                      >
                        {o.priority}
                      </div>
                    )}
                  </div>

                  {/* Status dot */}
                  <div
                    className="w-2 h-2 rounded-full shrink-0 mt-2"
                    style={{ backgroundColor: STATUS_COLORS[o.status] }}
                  />

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-900">{o.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {o.processName} · {o.clientName}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <span
                          className="text-xs px-2.5 py-1 rounded-lg font-medium text-white"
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
                        <span
                          className="text-xs px-2.5 py-1 rounded-lg font-medium"
                          style={{
                            backgroundColor: STATUS_COLORS[o.status] + '20',
                            color: STATUS_COLORS[o.status],
                          }}
                        >
                          {PIPELINE_STATUS_LABELS[o.status]}
                        </span>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="flex flex-wrap items-center gap-5 mt-3">
                      {o.estimatedCostReduction && (
                        <div className="flex items-center gap-1.5 text-xs">
                          <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="font-medium text-emerald-700">
                            {formatCurrency(o.estimatedCostReduction)}
                          </span>
                        </div>
                      )}
                      {o.estimatedHourReduction && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Clock className="w-3.5 h-3.5" />
                          {o.estimatedHourReduction}h/ano reduzidas
                        </div>
                      )}
                      {o.effortEstimate && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <TrendingUp className="w-3.5 h-3.5" />
                          {o.effortEstimate} dias de esforço
                        </div>
                      )}
                    </div>

                    {/* Progress */}
                    {o.progress > 0 && (
                      <div className="flex items-center gap-3 mt-3">
                        <Progress value={o.progress} color="#22c55e" className="flex-1" />
                        <span className="text-xs text-slate-400 w-8">{o.progress}%</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <Lightbulb className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Nenhuma oportunidade encontrada</p>
          </div>
        )}
      </div>

      {showModal && <OpportunityModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
