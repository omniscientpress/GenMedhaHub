import { describe, expect, it } from 'vitest'

import { FOUNDERS, SERVICES, SOLUTIONS } from '../src/config/content'
import { primaryNav } from '../src/config/navigation'

describe('GenMedha.in 2.0 IA', () => {
  it('has exactly six services', () => {
    expect(SERVICES).toHaveLength(6)
  })

  it('keeps mobile as its own service', () => {
    expect(SERVICES.some((s) => s.slug === 'mobile-applications')).toBe(true)
  })

  it('names both founder directors', () => {
    expect(FOUNDERS.map((f) => f.name)).toEqual(['Siva Kola', 'Srini Dova'])
  })

  it('does not put Industries in the header', () => {
    expect(primaryNav.some((item) => item.label === 'Industries')).toBe(false)
  })

  it('lists commerce solutions without a seventh service category', () => {
    expect(SOLUTIONS.length).toBeGreaterThanOrEqual(4)
    expect(SERVICES).toHaveLength(6)
  })
})
