import { NextRequest, NextResponse } from 'next/server'
import { mockOpportunities } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const processId = searchParams.get('processId')
  const status = searchParams.get('status')
  const type = searchParams.get('type')
  const impact = searchParams.get('impact')

  let opportunities = [...mockOpportunities]

  if (processId) {
    opportunities = opportunities.filter((o) => o.processId === processId)
  }

  if (status && status !== 'all') {
    opportunities = opportunities.filter((o) => o.status === status)
  }

  if (type && type !== 'all') {
    opportunities = opportunities.filter((o) => o.type === type)
  }

  if (impact && impact !== 'all') {
    opportunities = opportunities.filter((o) => o.impact === impact)
  }

  // Sort by priority descending
  opportunities.sort((a, b) => (b.priority || 0) - (a.priority || 0))

  return NextResponse.json(opportunities)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const newOpp = {
    id: String(Date.now()),
    ...body,
    progress: 0,
    priority: 50,
    createdAt: new Date().toISOString(),
  }
  return NextResponse.json(newOpp, { status: 201 })
}
