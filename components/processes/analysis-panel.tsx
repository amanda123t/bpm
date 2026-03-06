'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import {
  COMPLEXITY_LABELS,
  MATURITY_LABELS,
  PROBLEM_LABELS,
} from '@/lib/utils'
import { Save, AlertCircle, CheckCircle2 } from 'lucide-react'

interface AnalysisPanelProps {
  process: {
    id: string
    name: string
    analysis?: {
      complexity: string
      maturity: string
      problems: string[]
      riskScore?: number | null
      analyticalComments?: string | null
    } | null
  }
}

const PROBLEMS = [
  'REWORK',
  'MANUAL_ACTIVITIES',
  'LACK_OF_STANDARDIZATION',
  'PEOPLE_DEPENDENCY',
  'OPERATIONAL_ERRORS',
  'OPERATIONAL_RISK',
]

export function AnalysisPanel({ process }: AnalysisPanelProps) {
  const [form, setForm] = useState({
    complexity: process.analysis?.complexity || 'MEDIUM',
    maturity: process.analysis?.maturity || 'INITIAL',
    problems: process.analysis?.problems || [] as string[],
    riskScore: process.analysis?.riskScore || 50,
    analyticalComments: process.analysis?.analyticalComments || '',
  })
  const [saved, setSaved] = useState(false)

  const toggleProblem = (p: string) => {
    setForm((f) => ({
      ...f,
      problems: f.problems.includes(p)
        ? f.problems.filter((x) => x !== p)
        : [...f.problems, p],
    }))
  }

  const handleSave = () => {
    console.log('Saving analysis:', form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Complexity & Maturity */}
        <Card>
          <CardHeader>
            <CardTitle>Classificação do Processo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select
              label="Complexidade"
              value={form.complexity}
              onChange={(e) => setForm({ ...form, complexity: e.target.value })}
              options={[
                { value: 'LOW', label: 'Baixa' },
                { value: 'MEDIUM', label: 'Média' },
                { value: 'HIGH', label: 'Alta' },
              ]}
            />
            <Select
              label="Maturidade do Processo"
              value={form.maturity}
              onChange={(e) => setForm({ ...form, maturity: e.target.value })}
              options={[
                { value: 'INITIAL', label: 'Inicial' },
                { value: 'DEFINED', label: 'Definido' },
                { value: 'STANDARDIZED', label: 'Padronizado' },
                { value: 'OPTIMIZED', label: 'Otimizado' },
              ]}
            />
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">
                Score de Risco Operacional
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={form.riskScore}
                  onChange={(e) => setForm({ ...form, riskScore: Number(e.target.value) })}
                  className="flex-1 accent-indigo-600"
                />
                <span className={`w-10 text-center text-sm font-bold ${
                  form.riskScore > 75 ? 'text-red-600' :
                  form.riskScore > 50 ? 'text-orange-500' : 'text-slate-700'
                }`}>
                  {form.riskScore}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Problems identified */}
        <Card>
          <CardHeader>
            <CardTitle>Problemas Identificados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-2">
              {PROBLEMS.map((p) => {
                const active = form.problems.includes(p)
                return (
                  <button
                    key={p}
                    onClick={() => toggleProblem(p)}
                    className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                      active
                        ? 'bg-red-50 border-red-200 text-red-700'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {active ? (
                      <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-slate-300 shrink-0" />
                    )}
                    <span className="text-sm font-medium">{PROBLEM_LABELS[p]}</span>
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytical comments */}
      <Card>
        <CardHeader>
          <CardTitle>Comentários Analíticos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Registre a análise consultiva detalhada do processo — gargalos encontrados, causas raiz, impactos identificados, recomendações estratégicas..."
            value={form.analyticalComments}
            onChange={(e) => setForm({ ...form, analyticalComments: e.target.value })}
            rows={6}
          />
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {form.problems.length > 0 && (
                <p className="text-xs text-slate-500">
                  {form.problems.length} problema(s) identificado(s)
                </p>
              )}
            </div>
            <Button onClick={handleSave}>
              {saved ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Salvo!
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Salvar Análise
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Current analysis summary */}
      {(form.complexity || form.maturity) && (
        <Card className="bg-slate-50 border-slate-200">
          <CardContent className="p-4">
            <p className="text-xs font-medium text-slate-500 mb-3 uppercase tracking-wide">
              Resumo da Análise
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant={
                form.complexity === 'HIGH' ? 'danger' :
                form.complexity === 'MEDIUM' ? 'warning' : 'success'
              }>
                Complexidade: {COMPLEXITY_LABELS[form.complexity]}
              </Badge>
              <Badge variant="info">
                Maturidade: {MATURITY_LABELS[form.maturity]}
              </Badge>
              <Badge variant={
                form.riskScore > 75 ? 'danger' :
                form.riskScore > 50 ? 'warning' : 'success'
              }>
                Risco: {form.riskScore}/100
              </Badge>
              {form.problems.map((p) => (
                <Badge key={p} variant="danger">{PROBLEM_LABELS[p]}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
