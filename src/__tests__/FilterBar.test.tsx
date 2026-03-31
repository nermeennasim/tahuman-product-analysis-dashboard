import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

vi.mock('nuqs', () => {
  const mockSetFilters = vi.fn()
  let currentFilters = {
    dateRange: '365d',
    region: 'All',
    segment: 'All',
    feature: 'All',
  }

  return {
    useQueryStates: vi.fn(() => [currentFilters, mockSetFilters]),
    parseAsStringLiteral: vi.fn(() => ({
      withDefault: vi.fn((defaultVal) => ({ defaultVal })),
    })),
    __mockSetFilters: mockSetFilters,
    __setCurrentFilters: (f: typeof currentFilters) => { currentFilters = f },
  }
})

import FilterBar from '@/components/dashboard/FilterBar'

describe('FilterBar', () => {
  it('renders all filter selects', () => {
    render(<FilterBar />)
    expect(screen.getByLabelText('Date Range')).toBeTruthy()
    expect(screen.getByLabelText('Region')).toBeTruthy()
    expect(screen.getByLabelText('Segment')).toBeTruthy()
    expect(screen.getByLabelText('Feature')).toBeTruthy()
  })

  it('renders date range options', () => {
    render(<FilterBar />)
    const select = screen.getByLabelText('Date Range') as HTMLSelectElement
    const options = Array.from(select.options).map((o) => o.value)
    expect(options).toContain('7d')
    expect(options).toContain('30d')
    expect(options).toContain('90d')
    expect(options).toContain('365d')
  })

  it('renders region options including All, NA, EMEA, APAC, LATAM', () => {
    render(<FilterBar />)
    const select = screen.getByLabelText('Region') as HTMLSelectElement
    const options = Array.from(select.options).map((o) => o.value)
    expect(options).toContain('All')
    expect(options).toContain('NA')
    expect(options).toContain('EMEA')
    expect(options).toContain('APAC')
    expect(options).toContain('LATAM')
  })

  it('calls setFilters when region changes', async () => {
    const { __mockSetFilters } = await import('nuqs') as unknown as { __mockSetFilters: ReturnType<typeof vi.fn> }
    render(<FilterBar />)
    const regionSelect = screen.getByLabelText('Region')
    fireEvent.change(regionSelect, { target: { value: 'EMEA' } })
    expect(__mockSetFilters).toHaveBeenCalledWith({ region: 'EMEA' })
  })

  it('calls setFilters when segment changes', async () => {
    const { __mockSetFilters } = await import('nuqs') as unknown as { __mockSetFilters: ReturnType<typeof vi.fn> }
    render(<FilterBar />)
    const segmentSelect = screen.getByLabelText('Segment')
    fireEvent.change(segmentSelect, { target: { value: 'Enterprise' } })
    expect(__mockSetFilters).toHaveBeenCalledWith({ segment: 'Enterprise' })
  })
})
