'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { X } from 'lucide-react'

interface ClientModalProps {
  onClose: () => void
  client?: {
    id: string
    name: string
    segment: string
    size: string
    contactName: string
    contactEmail?: string
    projectStatus: string
    startDate: string
  }
}

export function ClientModal({ onClose, client }: ClientModalProps) {
  const [form, setForm] = useState({
    name: client?.name || '',
    segment: client?.segment || '',
    size: client?.size || 'MEDIUM',
    contactName: client?.contactName || '',
    contactEmail: client?.contactEmail || '',
    projectStatus: client?.projectStatus || 'ACTIVE',
    startDate: client?.startDate || new Date().toISOString().split('T')[0],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production: call API
    console.log('Submitting client:', form)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {client ? 'Editar Cliente' : 'Novo Cliente'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Preencha os dados da empresa
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            label="Nome da Empresa"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Ex: TechCorp SA"
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Segmento"
              value={form.segment}
              onChange={(e) => setForm({ ...form, segment: e.target.value })}
              placeholder="Ex: Tecnologia"
              required
            />
            <Select
              label="Porte"
              value={form.size}
              onChange={(e) => setForm({ ...form, size: e.target.value })}
              options={[
                { value: 'MICRO', label: 'Micro' },
                { value: 'SMALL', label: 'Pequena' },
                { value: 'MEDIUM', label: 'Média' },
                { value: 'LARGE', label: 'Grande' },
                { value: 'ENTERPRISE', label: 'Enterprise' },
              ]}
            />
          </div>

          <Input
            label="Responsável do Cliente"
            value={form.contactName}
            onChange={(e) => setForm({ ...form, contactName: e.target.value })}
            placeholder="Nome do contato"
            required
          />

          <Input
            label="Email do Contato"
            type="email"
            value={form.contactEmail}
            onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
            placeholder="email@empresa.com"
          />

          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Status do Projeto"
              value={form.projectStatus}
              onChange={(e) => setForm({ ...form, projectStatus: e.target.value })}
              options={[
                { value: 'PROPOSAL', label: 'Proposta' },
                { value: 'ACTIVE', label: 'Ativo' },
                { value: 'PAUSED', label: 'Pausado' },
                { value: 'COMPLETED', label: 'Concluído' },
                { value: 'CANCELLED', label: 'Cancelado' },
              ]}
            />
            <Input
              label="Data de Início"
              type="date"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="flex-1">
              {client ? 'Salvar Alterações' : 'Criar Cliente'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
