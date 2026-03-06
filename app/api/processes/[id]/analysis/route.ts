import { NextRequest, NextResponse } from 'next/server'
import { mockProcesses } from '@/lib/mock-data'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const process = mockProcesses.find((p) => p.id === id)
  if (!process) {
    return NextResponse.json({ error: 'Process not found' }, { status: 404 })
  }
  return NextResponse.json(process.analysis || null)
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()
  const process = mockProcesses.find((p) => p.id === id)
  if (!process) {
    return NextResponse.json({ error: 'Process not found' }, { status: 404 })
  }
  const analysis = {
    id: String(Date.now()),
    processId: id,
    ...body,
    updatedAt: new Date().toISOString(),
  }
  return NextResponse.json(analysis)
}
