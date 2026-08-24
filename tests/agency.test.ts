import { describe, expect, it } from 'vitest'

import { CAPABILITIES, FOUNDERS, PROOF_POINTS } from '../src/config/agency'
import { primaryNav } from '../src/config/navigation'

describe('GenMedha.in 2.0 IA', () => {
  it('has exactly six capability categories', () => {
    expect(CAPABILITIES).toHaveLength(6)
    expect(CAPABILITIES.map((item) => item.id)).toEqual([
      'ai',
      'web',
      'products',
      'mobile',
      'commerce',
      'growth',
    ])
  })

  it('names both founder directors without invented titles', () => {
    expect(FOUNDERS.map((founder) => founder.name)).toEqual(['Siva Kola', 'Srini Dova'])
  })

  it('only publishes confirmed proof figures', () => {
    expect(PROOF_POINTS.some((point) => point.value === '10+')).toBe(true)
    expect(PROOF_POINTS.some((point) => /1000|20\+/.test(point.value))).toBe(false)
  })

  it('does not put Industries in the header until those pages exist', () => {
    expect(primaryNav.some((item) => item.label === 'Industries')).toBe(false)
  })
})
