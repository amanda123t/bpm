'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/topbar'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { mockClients } from '@/lib/mock-data'
import {
  formatCurrency,
  COMPANY_SIZE_LABELS,
  PROJECT_STATUS_LABELS,
  formatDate,
} from '@/lib/utils'
import {
  Building2,
  Plus,
  Search,
  Users,
  GitBranch,
  Lightbulb,
  DollarSign,
  ChevronRight,
  Filter,
} from 'lucide-react'
import Link from 'next/link'
import { ClientModal } from '@/components/clients/client-modal'

const STATUS_VARIANT: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
  ACTIVE: 'success',
  PROPOSAL: 'info',
  PAUSED: 'warning',
  COMPLETED: 'default',
  CANCELLED: 'danger',
}

export default function ClientsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)

  const filtered = mockClients.filter((c) => {
    const matchSearch =
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.segment.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || c.projectStatus === statusFilter
    return matchSearch && matchStatus
  })

  const statuses = [
    { value: 'all', label: 'Todos' },
    { value: 'ACTIVE', label: 'Ativos' },
    { value: 'PROPOSAL', label: 'Proposta' },
    { value: 'PAUSED', label: 'Pausado' },
    { value: 'COMPLETED', label: 'Concluído' },
  ]

  return (
    <div className="animate-fade-in">
      <Topbar
        title="Clientes"
        subtitle={`${mockClients.length} empresas cadastradas`}
        actions={
          <Button onClick={() => setShowModal(true)}>
            <Plus className="w-4 h-4" />
            Novo Cliente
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
              placeholder="Buscar clientes..."
              className="w-full pl-8 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-lg">
            {statuses.map((s) => (
              <button
                key={s.value}
                onClick={() => setStatusFilter(s.value)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  statusFilter === s.value
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total', value: mockClients.length, color: 'text-slate-900' },
            { label: 'Ativos', value: mockClients.filter((c) => c.projectStatus === 'ACTIVE').length, color: 'text-emerald-600' },
            { label: 'Processos', value: mockClients.reduce((a, c) => a + c.processCount, 0), color: 'text-sky-600' },
            { label: 'Economia Total', value: formatCurrency(mockClients.reduce((a, c) => a + c.estimatedSavings, 0)), color: 'text-purple-600' },
          ].map((s) => (
            <Card key={s.label}>
              <CardContent className="p-4">
                <p className="text-xs text-slate-500">{s.label}</p>
                <p className={`text-lg font-bold mt-0.5 ${s.color}`}>{s.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Client cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((client) => (
            <Link key={client.id} href={`/clients/${client.id}`} className="block group">
              <Card className="hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-5">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {client.name}
                        </h3>
                        <p className="text-xs text-slate-400">{client.segment}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge variant={STATUS_VARIANT[client.projectStatus] || 'default'}>
                        {PROJECT_STATUS_LABELS[client.projectStatus]}
                      </Badge>
                      <span className="text-xs text-slate-400">
                        {COMPANY_SIZE_LABELS[client.size]}
                      </span>
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="flex items-center gap-2 mb-4 text-sm text-slate-600">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    {client.contactName}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <GitBranch className="w-3 h-3 text-slate-400" />
                      </div>
                      <p className="text-lg font-bold text-slate-900">{client.processCount}</p>
                      <p className="text-xs text-slate-400">Processos</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Lightbulb className="w-3 h-3 text-slate-400" />
                      </div>
                      <p className="text-lg font-bold text-slate-900">{client.opportunityCount}</p>
                      <p className="text-xs text-slate-400">Oport.</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <DollarSign className="w-3 h-3 text-slate-400" />
                      </div>
                      <p className="text-sm font-bold text-emerald-600">
                        {formatCurrency(client.estimatedSavings / 1000)}k
                      </p>
                      <p className="text-xs text-slate-400">Economia</p>
                    </div>
                  </div>

                  {/* Team */}
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                    <div className="flex -space-x-2">
                      {client.teamMembers.slice(0, 3).map((m, i) => (
                        <div
                          key={i}
                          className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 border-2 border-white flex items-center justify-center text-white text-xs font-medium"
                          title={m}
                        >
                          {m[0]}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-400 group-hover:text-indigo-500 transition-colors">
                      Ver detalhes
                      <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <Building2 className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Nenhum cliente encontrado</p>
          </div>
        )}
      </div>

      {showModal && <ClientModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
