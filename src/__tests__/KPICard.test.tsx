import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import KPICard from '@/components/dashboard/KPICard'

function UsersIcon() {
  return <svg data-testid="icon" />
}

describe('KPICard', () => {
  it('renders metric name and value', () => {
    render(
      <KPICard
        title="Monthly Active Users"
        value="24,831"
        trend={4.2}
        icon={<UsersIcon />}
      />
    )
    expect(screen.getByText('Monthly Active Users')).toBeTruthy()
    expect(screen.getByText('24,831')).toBeTruthy()
  })

  it('renders positive trend with percentage', () => {
    render(
      <KPICard
        title="MAU"
        value={24831}
        trend={4.2}
        icon={<UsersIcon />}
      />
    )
    expect(screen.getByText('4.2%')).toBeTruthy()
  })

  it('renders negative trend with percentage', () => {
    render(
      <KPICard
        title="Retention"
        value={68.4}
        trend={-1.3}
        icon={<UsersIcon />}
        suffix="%"
      />
    )
    expect(screen.getByText('1.3%')).toBeTruthy()
  })

  it('renders suffix when provided', () => {
    render(
      <KPICard
        title="Retention Rate"
        value={68.4}
        trend={0}
        icon={<UsersIcon />}
        suffix="%"
      />
    )
    expect(screen.getByText('%')).toBeTruthy()
  })

  it('renders skeleton when loading', () => {
    const { container } = render(
      <KPICard
        title="MAU"
        value={0}
        trend={0}
        icon={<UsersIcon />}
        loading
      />
    )
    expect(screen.queryByText('MAU')).toBeNull()
    expect(container.querySelector('.animate-pulse')).toBeTruthy()
  })
})
