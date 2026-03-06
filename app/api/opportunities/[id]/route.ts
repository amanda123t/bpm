import { NextRequest, NextResponse } from 'next/server'
import { mockOpportunities } from '@/lib/mock-data'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const opp = mockOpportunities.find((o) => o.id === id)
  if (!opp) {
    return NextResponse.json({ error: 'Opportunity not found' }, { status: 404 })
  }
  return NextResponse.json(opp)
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()
  const opp = mockOpportunities.find((o) => o.id === id)
  if (!opp) {
    return NextResponse.json({ error: 'Opportunity not found' }, { status: 404 })
  }
  return NextResponse.json({ ...opp, ...body, updatedAt: new Date().toISOString() })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const opp = mockOpportunities.find((o) => o.id === id)
  if (!opp) {
    return NextResponse.json({ error: 'Opportunity not found' }, { status: 404 })
  }
  return NextResponse.json({ success: true })
}
