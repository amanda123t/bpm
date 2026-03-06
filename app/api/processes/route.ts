import { NextRequest, NextResponse } from 'next/server'
import { mockProcesses } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const clientId = searchParams.get('clientId')
  const type = searchParams.get('type')
  const search = searchParams.get('search')

  let processes = [...mockProcesses]

  if (clientId) {
    processes = processes.filter((p) => p.clientId === clientId)
  }

  if (type && type !== 'all') {
    processes = processes.filter((p) => p.type === type)
  }

  if (search) {
    const lower = search.toLowerCase()
    processes = processes.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.area.toLowerCase().includes(lower) ||
        p.clientName.toLowerCase().includes(lower)
    )
  }

  return NextResponse.json(processes)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const newProcess = {
    id: String(Date.now()),
    ...body,
    opportunityCount: 0,
    estimatedSavings: 0,
    analysis: null,
  }
  return NextResponse.json(newProcess, { status: 201 })
}
