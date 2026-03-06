'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { X } from 'lucide-react'

interface OpportunityModalProps {
  onClose: () => void
  processId?: string
  opportunity?: {
    id: string
    title: string
    description?: string
    type: string
    impact: string
    implementationComplexity: string
    effortEstimate?: number
    estimatedHourReduction?: number
    estimatedCostReduction?: number
    status: string
  }
}

export function OpportunityModal({ onClose, processId, opportunity }: OpportunityModalProps) {
  const [form, setForm] = useState({
    title: opportunity?.title || '',
    description: opportunity?.description || '',
    type: opportunity?.type || 'AUTOMATION',
    impact: opportunity?.impact || 'MEDIUM',
    implementationComplexity: opportunity?.implementationComplexity || 'MEDIUM',
    effortEstimate: opportunity?.effortEstimate || '',
    estimatedHourReduction: opportunity?.estimatedHourReduction || '',
    estimatedCostReduction: opportunity?.estimatedCostReduction || '',
    status: opportunity?.status || 'IDENTIFIED',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Saving opportunity:', { processId, ...form })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-xl mx-4 max-h-[90vh] overflow-y-auto animate-fade-in">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 sticky top-0 bg-white">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {opportunity ? 'Editar Oportunidade' : 'Nova Oportunidade'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Registrar oportunidade de melhoria</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            label="Título da Oportunidade"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Ex: Automatizar emissão de NF-e"
            required
          />

          <Textarea
            label="Descrição"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Descreva a oportunidade identificada..."
            rows={3}
          />

          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Tipo de Melhoria"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              options={[
                { value: 'STANDARDIZATION', label: 'Padronização' },
                { value: 'OPTIMIZATION', label: 'Otimização' },
                { value: 'AUTOMATION', label: 'Automação' },
                { value: 'PROCESS_REDESIGN', label: 'Redesenho' },
                { value: 'DIGITALIZATION', label: 'Digitalização' },
                { value: 'AI_USE', label: 'Uso de IA' },
              ]}
            />
            <Select
              label="Impacto Esperado"
              value={form.impact}
              onChange={(e) => setForm({ ...form, impact: e.target.value })}
              options={[
                { value: 'LOW', label: 'Baixo' },
                { value: 'MEDIUM', label: 'Médio' },
                { value: 'HIGH', label: 'Alto' },
                { value: 'TRANSFORMATIONAL', label: 'Transformacional' },
              ]}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Complexidade de Implementação"
              value={form.implementationComplexity}
              onChange={(e) => setForm({ ...form, implementationComplexity: e.target.value })}
              options={[
                { value: 'LOW', label: 'Baixa' },
                { value: 'MEDIUM', label: 'Média' },
                { value: 'HIGH', label: 'Alta' },
              ]}
            />
            <Input
              label="Esforço Estimado (dias)"
              type="number"
              value={form.effortEstimate}
              onChange={(e) => setForm({ ...form, effortEstimate: e.target.value })}
              placeholder="Ex: 30"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Redução de Horas (h/ano)"
              type="number"
              value={form.estimatedHourReduction}
              onChange={(e) => setForm({ ...form, estimatedHourReduction: e.target.value })}
              placeholder="Ex: 240"
            />
            <Input
              label="Redução de Custo (R$)"
              type="number"
              value={form.estimatedCostReduction}
              onChange={(e) => setForm({ ...form, estimatedCostReduction: e.target.value })}
              placeholder="Ex: 80000"
            />
          </div>

          <Select
            label="Status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            options={[
              { value: 'IDENTIFIED', label: 'Identificada' },
              { value: 'PRIORITIZED', label: 'Priorizada' },
              { value: 'IN_ANALYSIS', label: 'Em análise' },
              { value: 'IN_DEVELOPMENT', label: 'Em desenvolvimento' },
              { value: 'IN_DEPLOYMENT', label: 'Em implantação' },
              { value: 'COMPLETED', label: 'Concluída' },
            ]}
          />

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="flex-1">
              {opportunity ? 'Salvar Alterações' : 'Criar Oportunidade'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
