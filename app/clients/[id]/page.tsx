'use client'

import { use } from 'react'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { mockClients, mockProcesses, mockOpportunities } from '@/lib/mock-data'
import {
  formatCurrency,
  COMPANY_SIZE_LABELS,
  PROJECT_STATUS_LABELS,
  PROCESS_TYPE_LABELS,
  OPPORTUNITY_TYPE_LABELS,
  IMPACT_LABELS,
  PIPELINE_STATUS_LABELS,
  STATUS_COLORS,
  OPPORTUNITY_COLORS,
  IMPACT_COLORS,
} from '@/lib/utils'
import {
  Building2,
  Users,
  GitBranch,
  Lightbulb,
  DollarSign,
  ArrowLeft,
  Plus,
  Edit,
  Mail,
  BarChart3,
} from 'lucide-react'
import Link from 'next/link'

export default function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const client = mockClients.find((c) => c.id === id) || mockClients[0]
  const processes = mockProcesses.filter((p) => p.clientId === id || p.clientId === '1')
  const opps = mockOpportunities.filter((o) =>
    processes.some((p) => p.id === o.processId)
  )

  const totalSavings = opps.reduce((a, o) => a + (o.estimatedCostReduction || 0), 0)
  const completedOpps = opps.filter((o) => o.status === 'COMPLETED').length

  return (
    <div className="animate-fade-in">
      <Topbar
        title={client.name}
        subtitle={`${client.segment} · ${COMPANY_SIZE_LABELS[client.size]}`}
        actions={
          <div className="flex items-center gap-2">
            <Link href="/clients">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
            </Link>
            <Button size="sm">
              <Edit className="w-4 h-4" />
              Editar
            </Button>
          </div>
        }
      />

      <div className="p-6 space-y-6">
        {/* Client overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Client info */}
          <Card className="lg:col-span-1">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{client.name}</h2>
                  <Badge variant="success">{PROJECT_STATUS_LABELS[client.projectStatus]}</Badge>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-slate-50">
                  <span className="text-slate-500">Segmento</span>
                  <span className="font-medium text-slate-800">{client.segment}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-50">
                  <span className="text-slate-500">Porte</span>
                  <span className="font-medium text-slate-800">{COMPANY_SIZE_LABELS[client.size]}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-50">
                  <span className="text-slate-500">Responsável</span>
                  <span className="font-medium text-slate-800">{client.contactName}</span>
                </div>
                {client.contactEmail && (
                  <div className="flex justify-between py-2 border-b border-slate-50">
                    <span className="text-slate-500">Email</span>
                    <a href={`mailto:${client.contactEmail}`} className="text-indigo-600 text-xs">
                      {client.contactEmail}
                    </a>
                  </div>
                )}
                <div className="flex justify-between py-2">
                  <span className="text-slate-500">Início</span>
                  <span className="font-medium text-slate-800">{client.startDate}</span>
                </div>
              </div>

              {/* Team */}
              <div className="mt-5 pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500 mb-2">Equipe responsável</p>
                <div className="flex flex-wrap gap-1.5">
                  {client.teamMembers.map((m) => (
                    <span
                      key={m}
                      className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-medium"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* KPIs */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {[
              { label: 'Processos Mapeados', value: processes.length, icon: GitBranch, color: '#6366f1', bg: 'bg-indigo-50' },
              { label: 'Oportunidades', value: opps.length, icon: Lightbulb, color: '#f59e0b', bg: 'bg-amber-50' },
              { label: 'Concluídas', value: completedOpps, icon: BarChart3, color: '#22c55e', bg: 'bg-emerald-50' },
              { label: 'Economia Potencial', value: formatCurrency(totalSavings), icon: DollarSign, color: '#8b5cf6', bg: 'bg-purple-50' },
            ].map((kpi) => {
              const Icon = kpi.icon
              return (
                <Card key={kpi.label}>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-9 h-9 rounded-xl ${kpi.bg} flex items-center justify-center`}>
                        <Icon className="w-4.5 h-4.5" style={{ color: kpi.color }} />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{kpi.value}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{kpi.label}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Processes */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle>Processos Mapeados</CardTitle>
              <Button size="sm">
                <Plus className="w-3.5 h-3.5" />
                Novo Processo
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {processes.map((p) => (
                <Link key={p.id} href={`/processes/${p.id}`}>
                  <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200 cursor-pointer">
                    <div className="w-9 h-9 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
                      <GitBranch className="w-4 h-4 text-sky-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800">{p.name}</p>
                      <p className="text-xs text-slate-400">
                        {p.area} · {PROCESS_TYPE_LABELS[p.type]}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <p className="text-xs text-slate-500">Volume mensal</p>
                        <p className="text-sm font-bold text-slate-800">
                          {p.monthlyVolume?.toLocaleString('pt-BR')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-500">Automação</p>
                        <div className="flex items-center gap-1.5">
                          <Progress value={p.automationLevel || 0} color="#8b5cf6" className="w-16" />
                          <span className="text-xs font-medium text-purple-600">
                            {p.automationLevel}%
                          </span>
                        </div>
                      </div>
                      <Badge variant="info">{p.opportunityCount} oport.</Badge>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent opportunities */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle>Oportunidades Recentes</CardTitle>
              <Link href="/opportunities">
                <Button variant="ghost" size="sm">Ver todas</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {opps.slice(0, 4).map((o) => (
                <div key={o.id} className="flex items-center gap-4 p-3 rounded-xl bg-slate-50">
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: STATUS_COLORS[o.status] }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800">{o.title}</p>
                    <p className="text-xs text-slate-400">{o.processName}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className="text-xs px-2 py-1 rounded-md font-medium text-white"
                      style={{ backgroundColor: OPPORTUNITY_COLORS[o.type] }}
                    >
                      {OPPORTUNITY_TYPE_LABELS[o.type]}
                    </span>
                    <Badge
                      variant={
                        o.impact === 'TRANSFORMATIONAL'
                          ? 'purple'
                          : o.impact === 'HIGH'
                          ? 'danger'
                          : o.impact === 'MEDIUM'
                          ? 'warning'
                          : 'default'
                      }
                    >
                      {IMPACT_LABELS[o.impact]}
                    </Badge>
                    {o.estimatedCostReduction && (
                      <span className="text-xs font-medium text-emerald-600">
                        {formatCurrency(o.estimatedCostReduction)}
                      </span>
                    )}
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
