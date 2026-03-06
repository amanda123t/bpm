'use client'

import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DonutChart } from '@/components/charts/donut-chart'
import { SimpleBarChart } from '@/components/charts/bar-chart'
import { Progress } from '@/components/ui/progress'
import { mockDashboardData } from '@/lib/mock-data'
import {
  formatCurrency,
  OPPORTUNITY_COLORS,
  IMPACT_COLORS,
  STATUS_COLORS,
} from '@/lib/utils'
import {
  Building2,
  GitBranch,
  Lightbulb,
  DollarSign,
  AlertTriangle,
  Zap,
  CheckCircle2,
} from 'lucide-react'

export default function DashboardPage() {
  const data = mockDashboardData

  const kpis = [
    {
      label: 'Clientes Ativos',
      value: data.activeClients,
      suffix: `de ${data.totalClients}`,
      icon: Building2,
      color: '#6366f1',
      bg: 'bg-indigo-50',
      change: '+2 este mês',
    },
    {
      label: 'Processos Mapeados',
      value: data.totalProcesses,
      icon: GitBranch,
      color: '#0ea5e9',
      bg: 'bg-sky-50',
      change: '+5 este mês',
    },
    {
      label: 'Oportunidades',
      value: data.totalOpportunities,
      icon: Lightbulb,
      color: '#f59e0b',
      bg: 'bg-amber-50',
      change: `${data.completedOpportunities} concluídas`,
    },
    {
      label: 'Economia Estimada',
      value: formatCurrency(data.estimatedSavings),
      icon: DollarSign,
      color: '#22c55e',
      bg: 'bg-emerald-50',
      change: 'Potencial total',
    },
  ]

  const typeChartData = data.opportunitiesByType.map((o) => ({
    name: o.label,
    value: o.count,
    color: OPPORTUNITY_COLORS[o.type] || '#94a3b8',
  }))

  const impactChartData = data.opportunitiesByImpact.map((o) => ({
    name: o.label,
    value: o.count,
    color: IMPACT_COLORS[o.impact] || '#94a3b8',
  }))

  return (
    <div className="animate-fade-in">
      <Topbar
        title="Dashboard Executivo"
        subtitle="Visão geral de processos e oportunidades"
      />

      <div className="p-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon
            return (
              <Card key={kpi.label}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                        {kpi.label}
                      </p>
                      <p className="text-2xl font-bold text-slate-900 mt-1">
                        {kpi.value}
                      </p>
                      {kpi.suffix && (
                        <p className="text-xs text-slate-400 mt-0.5">{kpi.suffix}</p>
                      )}
                    </div>
                    <div className={`w-10 h-10 rounded-xl ${kpi.bg} flex items-center justify-center`}>
                      <Icon className="w-5 h-5" style={{ color: kpi.color }} />
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 mt-3">{kpi.change}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Por Tipo de Oportunidade</CardTitle>
            </CardHeader>
            <CardContent>
              <DonutChart data={typeChartData} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Por Impacto</CardTitle>
            </CardHeader>
            <CardContent>
              <DonutChart data={impactChartData} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pipeline de Implementação</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-3">
                {data.pipelineStatus.map((s) => (
                  <div key={s.status} className="flex items-center gap-3">
                    <div
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: STATUS_COLORS[s.status] }}
                    />
                    <span className="text-sm text-slate-600 flex-1">{s.label}</span>
                    <span className="text-sm font-semibold text-slate-900 w-6 text-right">{s.count}</span>
                    <div className="w-16">
                      <Progress
                        value={(s.count / data.totalOpportunities) * 100}
                        color={STATUS_COLORS[s.status]}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-500" />
                <CardTitle>Maior Potencial de Automação</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.topAutomationProcesses.map((p) => (
                  <div key={p.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div>
                        <p className="text-sm font-medium text-slate-800">{p.name}</p>
                        <p className="text-xs text-slate-400">{p.client}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-slate-900">{p.score}</span>
                        <p className="text-xs text-emerald-600">{formatCurrency(p.savings)}</p>
                      </div>
                    </div>
                    <Progress value={p.score} color="#8b5cf6" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <CardTitle>Processos com Maior Risco Operacional</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.highRiskProcesses.map((p) => (
                  <div key={p.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div>
                        <p className="text-sm font-medium text-slate-800">{p.name}</p>
                        <p className="text-xs text-slate-400">
                          {p.client} · {p.area}
                        </p>
                      </div>
                      <Badge
                        variant={p.risk > 85 ? 'danger' : p.risk > 75 ? 'warning' : 'default'}
                      >
                        {p.risk}
                      </Badge>
                    </div>
                    <Progress
                      value={p.risk}
                      color={p.risk > 85 ? '#ef4444' : p.risk > 75 ? '#f97316' : '#f59e0b'}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Opportunities bar chart */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Volume de Oportunidades por Tipo</CardTitle>
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                {data.completedOpportunities} concluídas
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <SimpleBarChart
              data={data.opportunitiesByType.map((o) => ({
                name: o.label,
                value: o.count,
                color: OPPORTUNITY_COLORS[o.type],
              }))}
              height={200}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
