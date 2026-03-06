import { NextRequest, NextResponse } from 'next/server'
import { mockIndicators } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const processId = searchParams.get('processId')
  const type = searchParams.get('type')

  let indicators = [...mockIndicators]

  if (processId) {
    indicators = indicators.filter((i) => i.processId === processId)
  }

  if (type && type !== 'all') {
    indicators = indicators.filter((i) => i.type === type)
  }

  return NextResponse.json(indicators)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const newIndicator = {
    id: String(Date.now()),
    ...body,
    currentValue: null,
    trend: 'stable',
    values: [],
  }
  return NextResponse.json(newIndicator, { status: 201 })
}
