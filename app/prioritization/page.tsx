'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockOpportunities } from '@/lib/mock-data'
import {
  formatCurrency,
  OPPORTUNITY_TYPE_LABELS,
  IMPACT_LABELS,
  COMPLEXITY_LABELS,
  OPPORTUNITY_COLORS,
  IMPACT_COLORS,
} from '@/lib/utils'
import {
  Zap,
  TrendingUp,
  DollarSign,
  Clock,
} from 'lucide-react'

// Map impact/complexity to numeric values for matrix
const IMPACT_VALUE: Record<string, number> = {
  LOW: 1, MEDIUM: 2, HIGH: 3, TRANSFORMATIONAL: 4,
}
const COMPLEXITY_VALUE: Record<string, number> = {
  LOW: 1, MEDIUM: 2, HIGH: 3,
}

// Quadrants for the 4x4 matrix
const QUADRANTS = [
  { x: [1, 2], y: [3, 4], label: 'Fazer Primeiro', color: '#22c55e', bg: 'bg-emerald-50', description: 'Alto impacto · Baixa complexidade' },
  { x: [3, 4], y: [3, 4], label: 'Planejar', color: '#3b82f6', bg: 'bg-blue-50', description: 'Alto impacto · Alta complexidade' },
  { x: [1, 2], y: [1, 2], label: 'Quick Wins', color: '#f59e0b', bg: 'bg-amber-50', description: 'Baixo impacto · Baixa complexidade' },
  { x: [3, 4], y: [1, 2], label: 'Reavaliar', color: '#94a3b8', bg: 'bg-slate-50', description: 'Baixo impacto · Alta complexidade' },
]

function getQuadrant(impact: string, complexity: string) {
  const ix = IMPACT_VALUE[impact] || 2
  const cx = COMPLEXITY_VALUE[complexity] || 2
  if (ix >= 3 && cx <= 2) return 'Fazer Primeiro'
  if (ix >= 3 && cx >= 3) return 'Planejar'
  if (ix <= 2 && cx <= 2) return 'Quick Wins'
  return 'Reavaliar'
}

export default function PrioritizationPage() {
  const [hoveredOpp, setHoveredOpp] = useState<string | null>(null)

  const oppsWithPos = mockOpportunities.map((o) => ({
    ...o,
    ix: IMPACT_VALUE[o.impact] || 2,
    cx: COMPLEXITY_VALUE[o.implementationComplexity] || 2,
    quadrant: getQuadrant(o.impact, o.implementationComplexity),
  }))

  // Sorted by priority
  const ranked = [...oppsWithPos].sort((a, b) => (b.priority || 0) - (a.priority || 0))

  const quadrantCounts = QUADRANTS.map((q) => ({
    ...q,
    items: oppsWithPos.filter((o) => o.quadrant === q.label),
    savings: oppsWithPos
      .filter((o) => o.quadrant === q.label)
      .reduce((acc, o) => acc + (o.estimatedCostReduction || 0), 0),
  }))

  return (
    <div className="animate-fade-in">
      <Topbar
        title="Priorização Inteligente"
        subtitle="Matriz Impacto × Complexidade"
      />

      <div className="p-6 space-y-6">
        {/* Quadrant summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quadrantCounts.map((q) => (
            <Card key={q.label} className={`border-2 ${q.label === 'Fazer Primeiro' ? 'border-emerald-300' : 'border-slate-100'}`}>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: q.color }} />
                  <p className="text-sm font-semibold text-slate-900">{q.label}</p>
                </div>
                <p className="text-xs text-slate-400 mb-3">{q.description}</p>
                <p className="text-2xl font-bold text-slate-900">{q.items.length}</p>
                <p className="text-xs text-slate-500">oportunidades</p>
                {q.savings > 0 && (
                  <p className="text-xs font-medium text-emerald-600 mt-1">
                    {formatCurrency(q.savings)} potencial
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Matrix */}
        <Card>
          <CardHeader>
            <CardTitle>Matriz de Priorização</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              {/* Y axis label */}
              <div className="absolute -left-6 top-1/2 -translate-y-1/2 -rotate-90 text-xs text-slate-400 font-medium whitespace-nowrap">
                Impacto →
              </div>

              <div className="ml-4">
                {/* Y axis labels */}
                <div className="flex mb-1">
                  <div className="w-24 shrink-0" />
                  <div className="flex-1 grid grid-cols-4 gap-1">
                    {['Baixa', 'Baixa', 'Alta', 'Alta'].map((l, i) => (
                      <div key={i} className="text-center text-xs text-slate-400">{l}</div>
                    ))}
                  </div>
                </div>

                <div className="flex items-stretch">
                  {/* Y axis impact labels */}
                  <div className="w-24 shrink-0 grid grid-rows-2">
                    <div className="flex items-center justify-end pr-3 text-xs text-slate-500 font-medium">
                      Alto Impacto
                    </div>
                    <div className="flex items-center justify-end pr-3 text-xs text-slate-500 font-medium">
                      Baixo Impacto
                    </div>
                  </div>

                  {/* Matrix grid */}
                  <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-3 h-80">
                    {/* Q1: High Impact, Low Complexity — Fazer Primeiro */}
                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-3 overflow-y-auto">
                      <p className="text-xs font-bold text-emerald-700 mb-2 sticky top-0 bg-emerald-50">
                        ✅ Fazer Primeiro
                      </p>
                      <div className="space-y-1.5">
                        {oppsWithPos
                          .filter((o) => o.quadrant === 'Fazer Primeiro')
                          .map((o) => (
                            <div
                              key={o.id}
                              onMouseEnter={() => setHoveredOpp(o.id)}
                              onMouseLeave={() => setHoveredOpp(null)}
                              className={`text-xs p-2 rounded-lg cursor-pointer transition-all ${
                                hoveredOpp === o.id
                                  ? 'bg-emerald-200 shadow-sm'
                                  : 'bg-white border border-emerald-100'
                              }`}
                            >
                              <p className="font-medium text-slate-800 leading-tight">{o.title}</p>
                              <p className="text-slate-400 text-xs">{o.clientName}</p>
                              {o.estimatedCostReduction && (
                                <p className="text-emerald-600 font-medium mt-0.5">
                                  {formatCurrency(o.estimatedCostReduction)}
                                </p>
                              )}
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* Q2: High Impact, High Complexity — Planejar */}
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-3 overflow-y-auto">
                      <p className="text-xs font-bold text-blue-700 mb-2 sticky top-0 bg-blue-50">
                        📋 Planejar
                      </p>
                      <div className="space-y-1.5">
                        {oppsWithPos
                          .filter((o) => o.quadrant === 'Planejar')
                          .map((o) => (
                            <div
                              key={o.id}
                              onMouseEnter={() => setHoveredOpp(o.id)}
                              onMouseLeave={() => setHoveredOpp(null)}
                              className={`text-xs p-2 rounded-lg cursor-pointer transition-all ${
                                hoveredOpp === o.id
                                  ? 'bg-blue-200 shadow-sm'
                                  : 'bg-white border border-blue-100'
                              }`}
                            >
                              <p className="font-medium text-slate-800 leading-tight">{o.title}</p>
                              <p className="text-slate-400 text-xs">{o.clientName}</p>
                              {o.estimatedCostReduction && (
                                <p className="text-blue-600 font-medium mt-0.5">
                                  {formatCurrency(o.estimatedCostReduction)}
                                </p>
                              )}
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* Q3: Low Impact, Low Complexity — Quick Wins */}
                    <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-3 overflow-y-auto">
                      <p className="text-xs font-bold text-amber-700 mb-2 sticky top-0 bg-amber-50">
                        ⚡ Quick Wins
                      </p>
                      <div className="space-y-1.5">
                        {oppsWithPos
                          .filter((o) => o.quadrant === 'Quick Wins')
                          .map((o) => (
                            <div
                              key={o.id}
                              onMouseEnter={() => setHoveredOpp(o.id)}
                              onMouseLeave={() => setHoveredOpp(null)}
                              className={`text-xs p-2 rounded-lg cursor-pointer transition-all ${
                                hoveredOpp === o.id
                                  ? 'bg-amber-200 shadow-sm'
                                  : 'bg-white border border-amber-100'
                              }`}
                            >
                              <p className="font-medium text-slate-800 leading-tight">{o.title}</p>
                              <p className="text-slate-400 text-xs">{o.clientName}</p>
                            </div>
                          ))}
                        {oppsWithPos.filter((o) => o.quadrant === 'Quick Wins').length === 0 && (
                          <p className="text-xs text-amber-400 text-center py-4">Nenhuma</p>
                        )}
                      </div>
                    </div>

                    {/* Q4: Low Impact, High Complexity — Reavaliar */}
                    <div className="bg-slate-50 border-2 border-slate-200 rounded-xl p-3 overflow-y-auto">
                      <p className="text-xs font-bold text-slate-500 mb-2 sticky top-0 bg-slate-50">
                        🔄 Reavaliar
                      </p>
                      <div className="space-y-1.5">
                        {oppsWithPos
                          .filter((o) => o.quadrant === 'Reavaliar')
                          .map((o) => (
                            <div
                              key={o.id}
                              className="text-xs p-2 bg-white rounded-lg border border-slate-100"
                            >
                              <p className="font-medium text-slate-600 leading-tight">{o.title}</p>
                              <p className="text-slate-400 text-xs">{o.clientName}</p>
                            </div>
                          ))}
                        {oppsWithPos.filter((o) => o.quadrant === 'Reavaliar').length === 0 && (
                          <p className="text-xs text-slate-300 text-center py-4">Nenhuma</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* X axis label */}
                <div className="ml-24 mt-2 flex justify-between text-xs text-slate-400">
                  <span>← Baixa Complexidade</span>
                  <span>Alta Complexidade →</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ranking table */}
        <Card>
          <CardHeader>
            <CardTitle>Ranking de Prioridade</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {ranked.map((o, i) => (
                <div
                  key={o.id}
                  className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{
                      backgroundColor:
                        i === 0 ? '#f59e0b' :
                        i === 1 ? '#94a3b8' :
                        i === 2 ? '#b45309' : '#e2e8f0',
                      color: i < 3 ? 'white' : '#64748b',
                    }}
                  >
                    #{i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900">{o.title}</p>
                    <p className="text-xs text-slate-400">{o.clientName} · {o.processName}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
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
                    {o.estimatedCostReduction && (
                      <span className="text-xs font-bold text-emerald-600">
                        {formatCurrency(o.estimatedCostReduction)}
                      </span>
                    )}
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                      style={{
                        backgroundColor: (o.priority || 0) > 85 ? '#8b5cf620' : '#f1f5f9',
                        color: (o.priority || 0) > 85 ? '#8b5cf6' : '#64748b',
                      }}
                    >
                      {o.priority}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
