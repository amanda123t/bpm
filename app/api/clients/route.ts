import { NextRequest, NextResponse } from 'next/server'
import { mockClients } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')
  const search = searchParams.get('search')

  let clients = [...mockClients]

  if (status && status !== 'all') {
    clients = clients.filter((c) => c.projectStatus === status)
  }

  if (search) {
    const lower = search.toLowerCase()
    clients = clients.filter(
      (c) =>
        c.name.toLowerCase().includes(lower) ||
        c.segment.toLowerCase().includes(lower) ||
        c.contactName.toLowerCase().includes(lower)
    )
  }

  return NextResponse.json(clients)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const newClient = {
    id: String(Date.now()),
    ...body,
    processCount: 0,
    opportunityCount: 0,
    estimatedSavings: 0,
  }
  return NextResponse.json(newClient, { status: 201 })
}
