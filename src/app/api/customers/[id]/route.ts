import { NextRequest } from 'next/server'
import { getCustomerDetail } from '@/lib/mock-data'

export async function GET(
  _request: NextRequest,
  ctx: RouteContext<'/api/customers/[id]'>
) {
  await new Promise((resolve) => setTimeout(resolve, 200))

  const { id } = await ctx.params
  const customerId = parseInt(id, 10)

  if (isNaN(customerId)) {
    return Response.json({ error: 'Invalid customer ID' }, { status: 400 })
  }

  const customer = getCustomerDetail(customerId)

  if (!customer) {
    return Response.json({ error: 'Customer not found' }, { status: 404 })
  }

  return Response.json(customer)
}
