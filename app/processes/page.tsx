'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { mockProcesses } from '@/lib/mock-data'
import {
  PROCESS_TYPE_LABELS,
  COMPLEXITY_LABELS,
  MATURITY_LABELS,
  formatMinutes,
} from '@/lib/utils'
import {
  GitBranch,
  Plus,
  Search,
  Users,
  Clock,
  BarChart3,
  Zap,
  AlertCircle,
  ChevronRight,
  Filter,
} from 'lucide-react'
import Link from 'next/link'

const COMPLEXITY_COLORS = {
  LOW: 'success',
  MEDIUM: 'warning',
  HIGH: 'danger',
} as const

const MATURITY_COLORS = {
  INITIAL: 'danger',
  DEFINED: 'warning',
  STANDARDIZED: 'info',
  OPTIMIZED: 'success',
} as const

export default function ProcessesPage() {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')

  const filtered = mockProcesses.filter((p) => {
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.area.toLowerCase().includes(search.toLowerCase()) ||
      p.clientName.toLowerCase().includes(search.toLowerCase())
    const matchType = typeFilter === 'all' || p.type === typeFilter
    return matchSearch && matchType
  })

  return (
    <div className="animate-fade-in">
      <Topbar
        title="Processos"
        subtitle={`${mockProcesses.length} processos mapeados`}
        actions={
          <Button>
            <Plus className="w-4 h-4" />
            Novo Processo
          </Button>
        }
      />

      <div className="p-6 space-y-5">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-52 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar processos..."
              className="w-full pl-8 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-lg">
            {[
              { value: 'all', label: 'Todos' },
              { value: 'OPERATIONAL', label: 'Operacional' },
              { value: 'SUPPORT', label: 'Suporte' },
              { value: 'STRATEGIC', label: 'Estratégico' },
            ].map((t) => (
              <button
                key={t.value}
                onClick={() => setTypeFilter(t.value)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  typeFilter === t.value
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Process list */}
        <div className="space-y-3">
          {filtered.map((p) => (
            <Link key={p.id} href={`/processes/${p.id}`}>
              <Card className="hover:shadow-md transition-shadow duration-200 cursor-pointer">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center shrink-0 mt-0.5">
                      <GitBranch className="w-5 h-5 text-sky-600" />
                    </div>

                    {/* Main info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-slate-900">{p.name}</h3>
                            <Badge variant="secondary" className="text-xs">
                              v{p.version}
                            </Badge>
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {p.clientName} · {p.area}
                            {p.macroProcess && ` · ${p.macroProcess}`}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Badge variant="secondary">
                            {PROCESS_TYPE_LABELS[p.type]}
                          </Badge>
                          {p.analysis && (
                            <>
                              <Badge variant={COMPLEXITY_COLORS[p.analysis.complexity as keyof typeof COMPLEXITY_COLORS]}>
                                {COMPLEXITY_LABELS[p.analysis.complexity]} complexidade
                              </Badge>
                              <Badge variant={MATURITY_COLORS[p.analysis.maturity as keyof typeof MATURITY_COLORS]}>
                                {MATURITY_LABELS[p.analysis.maturity]}
                              </Badge>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Metrics row */}
                      <div className="flex flex-wrap items-center gap-5 mt-4">
                        {p.monthlyVolume && (
                          <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <BarChart3 className="w-3.5 h-3.5" />
                            <span>{p.monthlyVolume.toLocaleString('pt-BR')} / mês</span>
                          </div>
                        )}
                        {p.avgExecutionTime && (
                          <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{formatMinutes(p.avgExecutionTime)}</span>
                          </div>
                        )}
                        {p.peopleInvolved && (
                          <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <Users className="w-3.5 h-3.5" />
                            <span>{p.peopleInvolved} pessoas</span>
                          </div>
                        )}
                        {p.analysis?.riskScore && (
                          <div className="flex items-center gap-1.5 text-xs">
                            <AlertCircle className="w-3.5 h-3.5 text-orange-400" />
                            <span className="text-orange-600 font-medium">
                              Risco {p.analysis.riskScore}
                            </span>
                          </div>
                        )}
                        <div className="flex items-center gap-1.5 text-xs text-purple-600 font-medium">
                          <Zap className="w-3.5 h-3.5" />
                          <span>{p.opportunityCount} oportunidades</span>
                        </div>
                      </div>

                      {/* Automation / standardization levels */}
                      <div className="flex flex-wrap gap-6 mt-4">
                        <div className="flex items-center gap-2 min-w-40">
                          <span className="text-xs text-slate-400 w-20">Padronização</span>
                          <Progress value={p.standardizationLevel || 0} color="#3b82f6" className="flex-1" />
                          <span className="text-xs font-medium text-blue-600 w-8 text-right">
                            {p.standardizationLevel}%
                          </span>
                        </div>
                        <div className="flex items-center gap-2 min-w-40">
                          <span className="text-xs text-slate-400 w-20">Automação</span>
                          <Progress value={p.automationLevel || 0} color="#8b5cf6" className="flex-1" />
                          <span className="text-xs font-medium text-purple-600 w-8 text-right">
                            {p.automationLevel}%
                          </span>
                        </div>
                      </div>
                    </div>

                    <ChevronRight className="w-4 h-4 text-slate-300 shrink-0 mt-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <GitBranch className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Nenhum processo encontrado</p>
          </div>
        )}
      </div>
    </div>
  )
}
