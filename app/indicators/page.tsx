'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { mockIndicators } from '@/lib/mock-data'
import { INDICATOR_TYPE_LABELS } from '@/lib/utils'
import { SimpleLineChart } from '@/components/charts/line-chart'
import {
  BarChart3,
  Plus,
  TrendingUp,
  TrendingDown,
  Minus,
  Target,
} from 'lucide-react'

const TYPE_COLORS: Record<string, string> = {
  EFFICIENCY: '#6366f1',
  QUALITY: '#22c55e',
  TIME: '#0ea5e9',
  COST: '#f59e0b',
  RISK: '#ef4444',
}

const TYPE_VARIANTS: Record<string, 'info' | 'success' | 'warning' | 'danger' | 'default'> = {
  EFFICIENCY: 'info',
  QUALITY: 'success',
  TIME: 'info',
  COST: 'warning',
  RISK: 'danger',
}

export default function IndicatorsPage() {
  const [typeFilter, setTypeFilter] = useState('all')

  const filtered = mockIndicators.filter(
    (i) => typeFilter === 'all' || i.type === typeFilter
  )

  const types = ['all', 'EFFICIENCY', 'QUALITY', 'TIME', 'COST', 'RISK']

  return (
    <div className="animate-fade-in">
      <Topbar
        title="Indicadores de Processo"
        subtitle="Acompanhe KPIs e métricas dos processos"
        actions={
          <Button>
            <Plus className="w-4 h-4" />
            Novo Indicador
          </Button>
        }
      />

      <div className="p-6 space-y-5">
        {/* Type filters */}
        <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-lg w-fit">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                typeFilter === t
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t === 'all' ? 'Todos' : INDICATOR_TYPE_LABELS[t]}
            </button>
          ))}
        </div>

        {/* Indicators grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((ind) => {
            const isAboveTarget = ind.target && ind.currentValue > ind.target
            const improvement = ind.values.length > 1
              ? ((ind.values[ind.values.length - 1].value - ind.values[0].value) / ind.values[0].value * 100)
              : 0
            const improving = ind.trend === 'down' ? improvement < 0 : improvement > 0

            return (
              <Card key={ind.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{ind.name}</CardTitle>
                      <p className="text-xs text-slate-400 mt-0.5">{ind.processName}</p>
                    </div>
                    <Badge variant={TYPE_VARIANTS[ind.type] || 'default'}>
                      {INDICATOR_TYPE_LABELS[ind.type]}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Current value */}
                  <div className="flex items-end gap-3 mb-4">
                    <div>
                      <p className="text-3xl font-bold text-slate-900">
                        {ind.currentValue}
                        <span className="text-lg font-normal text-slate-400 ml-1">{ind.unit}</span>
                      </p>
                    </div>
                    <div className="mb-1">
                      {improving ? (
                        <div className="flex items-center gap-1 text-emerald-600 text-xs font-medium">
                          <TrendingUp className="w-3.5 h-3.5" />
                          {Math.abs(improvement).toFixed(1)}%
                        </div>
                      ) : improvement < 0 ? (
                        <div className="flex items-center gap-1 text-red-500 text-xs font-medium">
                          <TrendingDown className="w-3.5 h-3.5" />
                          {Math.abs(improvement).toFixed(1)}%
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-slate-400 text-xs">
                          <Minus className="w-3.5 h-3.5" />
                          Estável
                        </div>
                      )}
                    </div>
                  </div>

                  {ind.target && (
                    <div className="flex items-center gap-1.5 text-xs mb-4">
                      <Target className="w-3 h-3 text-slate-400" />
                      <span className="text-slate-500">Meta: {ind.target} {ind.unit}</span>
                      <span className={isAboveTarget ? 'text-red-500 font-medium' : 'text-emerald-600 font-medium'}>
                        {isAboveTarget ? '↑ acima da meta' : '✓ dentro da meta'}
                      </span>
                    </div>
                  )}

                  {/* Chart */}
                  <SimpleLineChart
                    data={ind.values.map((v) => ({ name: v.month, value: v.value }))}
                    target={ind.target || undefined}
                    unit={ind.unit || undefined}
                    color={TYPE_COLORS[ind.type] || '#6366f1'}
                    height={130}
                  />

                  {/* Value table */}
                  <div className="mt-3 flex justify-between text-xs text-slate-400">
                    {ind.values.slice(-3).map((v) => (
                      <div key={v.month} className="text-center">
                        <p className="font-medium text-slate-700">{v.value}</p>
                        <p>{v.month}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Nenhum indicador encontrado</p>
          </div>
        )}
      </div>
    </div>
  )
}
