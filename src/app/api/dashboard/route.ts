import { NextRequest } from 'next/server'
import { getDashboardData } from '@/lib/mock-data'
import type { FilterState } from '@/lib/types'

export async function GET(request: NextRequest) {
  await new Promise((resolve) => setTimeout(resolve, 300))

  const searchParams = request.nextUrl.searchParams

  const filters: Partial<FilterState> = {
    dateRange: (searchParams.get('dateRange') as FilterState['dateRange']) ?? '365d',
    region: (searchParams.get('region') as FilterState['region']) ?? 'All',
    segment: (searchParams.get('segment') as FilterState['segment']) ?? 'All',
    feature: (searchParams.get('feature') as FilterState['feature']) ?? 'All',
  }

  const data = getDashboardData(filters)

  return Response.json(data)
}
