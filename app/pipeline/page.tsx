'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { mockOpportunities } from '@/lib/mock-data'
import {
  formatCurrency,
  OPPORTUNITY_TYPE_LABELS,
  IMPACT_LABELS,
  PIPELINE_STATUS_LABELS,
  STATUS_COLORS,
  OPPORTUNITY_COLORS,
  IMPACT_COLORS,
} from '@/lib/utils'
import { TrendingUp, Plus, GripVertical } from 'lucide-react'

const COLUMNS = [
  { id: 'IDENTIFIED', label: 'Identificada', color: '#94a3b8' },
  { id: 'PRIORITIZED', label: 'Priorizada', color: '#3b82f6' },
  { id: 'IN_ANALYSIS', label: 'Em análise', color: '#f59e0b' },
  { id: 'IN_DEVELOPMENT', label: 'Em desenvolvimento', color: '#8b5cf6' },
  { id: 'IN_DEPLOYMENT', label: 'Em implantação', color: '#f97316' },
  { id: 'COMPLETED', label: 'Concluída', color: '#22c55e' },
]

export default function PipelinePage() {
  const [opportunities, setOpportunities] = useState(mockOpportunities)

  const moveOpportunity = (id: string, newStatus: string) => {
    setOpportunities((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
    )
  }

  return (
    <div className="animate-fade-in">
      <Topbar
        title="Pipeline de Implementação"
        subtitle="Acompanhe o progresso das oportunidades"
        actions={
          <Button>
            <Plus className="w-4 h-4" />
            Nova Oportunidade
          </Button>
        }
      />

      {/* Stats bar */}
      <div className="px-6 pt-6">
        <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-200 overflow-x-auto">
          {COLUMNS.map((col) => {
            const count = opportunities.filter((o) => o.status === col.id).length
            return (
              <div key={col.id} className="flex items-center gap-2 shrink-0">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: col.color }} />
                <span className="text-xs text-slate-500">{col.label}</span>
                <span
                  className="text-xs font-bold px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: col.color + '20', color: col.color }}
                >
                  {count}
                </span>
              </div>
            )
          })}
          <div className="ml-auto shrink-0 text-xs text-slate-400">
            Total: {opportunities.length} oportunidades
          </div>
        </div>
      </div>

      {/* Kanban board */}
      <div className="p-6 overflow-x-auto">
        <div className="flex gap-4 min-w-max">
          {COLUMNS.map((col) => {
            const colOpps = opportunities.filter((o) => o.status === col.id)
            const colSavings = colOpps.reduce(
              (acc, o) => acc + (o.estimatedCostReduction || 0),
              0
            )

            return (
              <div key={col.id} className="w-72 flex flex-col gap-3">
                {/* Column header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: col.color }} />
                    <h3 className="text-sm font-semibold text-slate-700">{col.label}</h3>
                    <span
                      className="text-xs font-medium px-1.5 py-0.5 rounded-full"
                      style={{ backgroundColor: col.color + '20', color: col.color }}
                    >
                      {colOpps.length}
                    </span>
                  </div>
                  {colSavings > 0 && (
                    <span className="text-xs text-emerald-600 font-medium">
                      {formatCurrency(colSavings / 1000)}k
                    </span>
                  )}
                </div>

                {/* Cards */}
                <div className="space-y-2 min-h-24">
                  {colOpps.map((o) => (
                    <div
                      key={o.id}
                      className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <p className="text-sm font-medium text-slate-900 leading-tight">
                          {o.title}
                        </p>
                        <GripVertical className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
                      </div>

                      <p className="text-xs text-slate-400 mb-2">{o.processName}</p>

                      <div className="flex flex-wrap gap-1.5 mb-2.5">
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
                      </div>

                      {o.estimatedCostReduction && (
                        <p className="text-xs font-semibold text-emerald-600 mb-2">
                          {formatCurrency(o.estimatedCostReduction)}
                        </p>
                      )}

                      {o.progress > 0 && (
                        <div className="mb-3">
                          <Progress value={o.progress} color={col.color} />
                        </div>
                      )}

                      {/* Move buttons */}
                      {col.id !== 'COMPLETED' && (
                        <div className="flex gap-1.5 mt-2 pt-2 border-t border-slate-50">
                          {COLUMNS.filter((c) => c.id !== col.id).slice(0, 2).map((nextCol) => (
                            <button
                              key={nextCol.id}
                              onClick={() => moveOpportunity(o.id, nextCol.id)}
                              className="flex-1 text-xs py-1 rounded-lg border border-slate-200 text-slate-500 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                            >
                              → {nextCol.label.split(' ')[0]}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {colOpps.length === 0 && (
                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center">
                      <p className="text-xs text-slate-400">Sem oportunidades</p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
