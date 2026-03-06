import { NextResponse } from 'next/server'
import { mockDashboardData } from '@/lib/mock-data'

export async function GET() {
  try {
    // In production, query from database
    // For demo, return mock data
    return NextResponse.json(mockDashboardData)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 })
  }
}
