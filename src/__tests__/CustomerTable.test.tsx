import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import CustomerTable from '@/components/dashboard/CustomerTable'
import type { CustomerRow } from '@/lib/types'

vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}))

const mockCustomers: CustomerRow[] = [
  {
    id: 1,
    name: 'Acme Corp',
    region: 'NA',
    segment: 'Enterprise',
    mau: 4200,
    retention: 91,
    status: 'Healthy',
    mrr: 12500,
  },
  {
    id: 2,
    name: 'Globex Inc',
    region: 'EMEA',
    segment: 'Mid-Market',
    mau: 1800,
    retention: 74,
    status: 'At Risk',
    mrr: 4800,
  },
  {
    id: 3,
    name: 'Weyland Corp',
    region: 'LATAM',
    segment: 'SMB',
    mau: 290,
    retention: 22,
    status: 'Churned',
    mrr: 0,
  },
]

describe('CustomerTable', () => {
  it('renders all customer names', () => {
    render(<CustomerTable customers={mockCustomers} />)
    expect(screen.getByText('Acme Corp')).toBeTruthy()
    expect(screen.getByText('Globex Inc')).toBeTruthy()
    expect(screen.getByText('Weyland Corp')).toBeTruthy()
  })

  it('renders column headers', () => {
    render(<CustomerTable customers={mockCustomers} />)
    expect(screen.getByText('Name')).toBeTruthy()
    expect(screen.getByText('Region')).toBeTruthy()
    expect(screen.getByText('Segment')).toBeTruthy()
    expect(screen.getByText('MAU')).toBeTruthy()
    expect(screen.getByText('Retention')).toBeTruthy()
    expect(screen.getByText('Status')).toBeTruthy()
  })

  it('renders status badges with correct labels', () => {
    render(<CustomerTable customers={mockCustomers} />)
    expect(screen.getByText('Healthy')).toBeTruthy()
    expect(screen.getByText('At Risk')).toBeTruthy()
    expect(screen.getByText('Churned')).toBeTruthy()
  })

  it('renders customer rows sorted by MAU descending', () => {
    render(<CustomerTable customers={mockCustomers} />)
    const rows = screen.getAllByRole('row')
    expect(rows[1].textContent).toContain('Acme Corp')
    expect(rows[2].textContent).toContain('Globex Inc')
    expect(rows[3].textContent).toContain('Weyland Corp')
  })

  it('renders links to customer detail pages', () => {
    render(<CustomerTable customers={mockCustomers} />)
    const link = screen.getByRole('link', { name: 'Acme Corp' })
    expect(link.getAttribute('href')).toBe('/customers/1')
  })

  it('renders empty state when no customers', () => {
    render(<CustomerTable customers={[]} />)
    expect(screen.getByText('No customers found')).toBeTruthy()
  })

  it('renders skeleton loading rows when loading', () => {
    const { container } = render(<CustomerTable customers={[]} loading />)
    expect(screen.queryByText('No customers found')).toBeNull()
    expect(container.querySelector('.animate-pulse')).toBeTruthy()
  })
})
