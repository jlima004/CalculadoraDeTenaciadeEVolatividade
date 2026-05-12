import { describe, expect, it } from 'vitest'
import { normalize, normalizeFinite, NORMALIZATION_RANGES } from '../engine/normalization'
import { clamp01, toFiniteNumber } from '../utils'

describe('numeric utilities', () => {
  it('clamps scores to the inclusive 0 to 1 range', () => {
    expect(clamp01(-0.2)).toBe(0)
    expect(clamp01(0.4)).toBe(0.4)
    expect(clamp01(1.8)).toBe(1)
    expect(clamp01(Number.NaN)).toBe(0)
  })

  it('parses finite numbers from numeric strings and rejects invalid values', () => {
    expect(toFiniteNumber(' 12.5 ')).toBe(12.5)
    expect(toFiniteNumber(7)).toBe(7)
    expect(toFiniteNumber('')).toBeUndefined()
    expect(toFiniteNumber('not-a-number')).toBeUndefined()
    expect(toFiniteNumber(Number.NaN)).toBeUndefined()
    expect(toFiniteNumber(undefined)).toBeUndefined()
  })
})

describe('normalization', () => {
  it('normalizes values and clamps outside the configured range', () => {
    expect(normalize(50, 50, 400)).toBe(0)
    expect(normalize(225, 50, 400)).toBe(0.5)
    expect(normalize(400, 50, 400)).toBe(1)
    expect(normalize(10, 50, 400)).toBe(0)
    expect(normalize(1000, 50, 400)).toBe(1)
    expect(normalize(Number.NaN, 50, 400)).toBe(0)
  })

  it('returns undefined for invalid optional feature values', () => {
    expect(normalizeFinite(Number.NaN, NORMALIZATION_RANGES.molecularWeight)).toBeUndefined()
    expect(normalizeFinite(undefined, NORMALIZATION_RANGES.molecularWeight)).toBeUndefined()
    expect(normalizeFinite(225, NORMALIZATION_RANGES.molecularWeight)).toBe(0.5)
  })
})
