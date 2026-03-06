'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { mockProcesses, mockClients } from '@/lib/mock-data'
import {
  formatCurrency,
  formatMinutes,
  PROCESS_TYPE_LABELS,
  COMPLEXITY_LABELS,
  MATURITY_LABELS,
} from '@/lib/utils'
import {
  Briefcase,
  Search,
  ArrowUpDown,
  Users,
  Clock,
  BarChart3,
  Zap,
  AlertTriangle,
  DollarSign,
  ChevronRight,
  Filter,
} from 'lucide-react'
import Link from 'next/link'

type SortKey = 'name' | 'volume' | 'automation' | 'opportunities' | 'risk'

export default function PortfolioPage() {
  const [search, setSearch] = useState('')
  const [clientFilter, setClientFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [sortKey, setSortKey] = useState<SortKey>('volume')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const filtered = mockProcesses
    .filter((p) => {
      const matchSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.area.toLowerCase().includes(search.toLowerCase()) ||
        p.clientName.toLowerCase().includes(search.toLowerCase())
      const matchClient = clientFilter === 'all' || p.clientId === clientFilter
      const matchType = typeFilter === 'all' || p.type === typeFilter
      return matchSearch && matchClient && matchType
    })
    .sort((a, b) => {
      let aVal: number, bVal: number
      switch (sortKey) {
        case 'volume': aVal = a.monthlyVolume || 0; bVal = b.monthlyVolume || 0; break
        case 'automation': aVal = a.automationLevel || 0; bVal = b.automationLevel || 0; break
        case 'opportunities': aVal = a.opportunityCount; bVal = b.opportunityCount; break
        case 'risk': aVal = a.analysis?.riskScore || 0; bVal = b.analysis?.riskScore || 0; break
        default: return a.name.localeCompare(b.name)
      }
      return sortDir === 'desc' ? bVal - aVal : aVal - bVal
    })

  const SortButton = ({ label, keyName }: { label: string; keyName: SortKey }) => (
    <button
      onClick={() => handleSort(keyName)}
      className={`flex items-center gap-1 text-xs font-medium transition-colors ${
        sortKey === keyName ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
      }`}
    >
      {label}
      <ArrowUpDown className="w-3 h-3" />
    </button>
  )

  return (
    <div className="animate-fade-in">
      <Topbar
        title="Portfólio de Processos"
        subtitle="Visão consolidada de todos os processos"
      />

      <div className="p-6 space-y-5">
        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Card><CardContent className="p-4">
            <p className="text-xs text-slate-500">Total de Processos</p>
            <p className="text-xl font-bold text-slate-900">{mockProcesses.length}</p>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <p className="text-xs text-slate-500">Volume Total/Mês</p>
            <p className="text-xl font-bold text-sky-600">
              {mockProcesses.reduce((a, p) => a + (p.monthlyVolume || 0), 0).toLocaleString('pt-BR')}
            </p>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <p className="text-xs text-slate-500">Automação Média</p>
            <p className="text-xl font-bold text-purple-600">
              {Math.round(mockProcesses.reduce((a, p) => a + (p.automationLevel || 0), 0) / mockProcesses.length)}%
            </p>
          </CardContent></Card>
          <Card><CardContent className="p-4">
            <p className="text-xs text-slate-500">Economia Potencial</p>
            <p className="text-lg font-bold text-emerald-600">
              {formatCurrency(mockProcesses.reduce((a, p) => a + (p.estimatedSavings || 0), 0))}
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
              placeholder="Buscar processo, área, cliente..."
              className="w-full pl-8 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <select
            value={clientFilter}
            onChange={(e) => setClientFilter(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">Todos os clientes</option>
            {mockClients.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">Todos os tipos</option>
            <option value="OPERATIONAL">Operacional</option>
            <option value="SUPPORT">Suporte</option>
            <option value="STRATEGIC">Estratégico</option>
          </select>
        </div>

        {/* Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left px-5 py-3.5">
                    <SortButton label="Processo" keyName="name" />
                  </th>
                  <th className="text-left px-4 py-3.5 text-xs text-slate-400 font-medium">Área / Tipo</th>
                  <th className="text-right px-4 py-3.5">
                    <SortButton label="Volume/Mês" keyName="volume" />
                  </th>
                  <th className="text-left px-4 py-3.5 text-xs text-slate-400 font-medium">Tempo Médio</th>
                  <th className="text-left px-4 py-3.5">
                    <SortButton label="Automação" keyName="automation" />
                  </th>
                  <th className="text-center px-4 py-3.5">
                    <SortButton label="Oport." keyName="opportunities" />
                  </th>
                  <th className="text-center px-4 py-3.5">
                    <SortButton label="Risco" keyName="risk" />
                  </th>
                  <th className="text-right px-4 py-3.5 text-xs text-slate-400 font-medium">Economia</th>
                  <th className="px-4 py-3.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{p.name}</p>
                        <p className="text-xs text-slate-400">{p.clientName}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div>
                        <p className="text-sm text-slate-700">{p.area}</p>
                        <Badge variant="secondary" className="mt-0.5">{PROCESS_TYPE_LABELS[p.type]}</Badge>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className="text-sm font-semibold text-slate-800">
                        {p.monthlyVolume?.toLocaleString('pt-BR') || '—'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1 text-sm text-slate-600">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {p.avgExecutionTime ? formatMinutes(p.avgExecutionTime) : '—'}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2 w-32">
                        <Progress value={p.automationLevel || 0} color="#8b5cf6" className="flex-1" />
                        <span className="text-xs font-medium text-purple-600 w-8 text-right">
                          {p.automationLevel}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <span className={`text-sm font-bold ${p.opportunityCount > 5 ? 'text-amber-600' : 'text-slate-700'}`}>
                        {p.opportunityCount}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      {p.analysis?.riskScore ? (
                        <span className={`text-sm font-bold ${
                          p.analysis.riskScore > 75 ? 'text-red-600' :
                          p.analysis.riskScore > 50 ? 'text-orange-500' : 'text-slate-600'
                        }`}>
                          {p.analysis.riskScore}
                        </span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className="text-sm font-semibold text-emerald-600">
                        {p.estimatedSavings ? formatCurrency(p.estimatedSavings / 1000) + 'k' : '—'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <Link href={`/processes/${p.id}`}>
                        <button className="p-1.5 rounded-lg hover:bg-slate-200 transition-colors">
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Nenhum processo encontrado</p>
          </div>
        )}
      </div>
    </div>
  )
}
