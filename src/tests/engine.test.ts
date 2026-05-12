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

import {
  DEFAULT_TENACITY_WEIGHTS,
  DEFAULT_VOLATILITY_WEIGHTS,
  mergeWeights,
  weightedAverage
} from '../engine/weights'

describe('weights', () => {
  it('uses the configured default engine weights', () => {
    expect(DEFAULT_VOLATILITY_WEIGHTS).toEqual({
      vaporPressure: 0.5,
      molecularWeight: 0.3,
      xlogp: 0.2
    })
    expect(DEFAULT_TENACITY_WEIGHTS).toEqual({
      xlogp: 0.4,
      molecularWeight: 0.4,
      rotatableBonds: 0.2,
      tpsaPenalty: 0.1
    })
  })

  it('rebases weights across only usable feature values', () => {
    expect(
      weightedAverage([
        { value: undefined, weight: 0.5 },
        { value: Number.NaN, weight: 0.9 },
        { value: 0.25, weight: 0.3 },
        { value: 0.75, weight: 0.2 }
      ])
    ).toBeCloseTo(0.45, 5)
  })

  it('returns the neutral fallback when no features are usable', () => {
    expect(weightedAverage([{ value: undefined, weight: 1 }])).toBe(0.5)
  })

  it('merges finite non-negative custom weights and keeps defaults for invalid custom values', () => {
    expect(
      mergeWeights(DEFAULT_VOLATILITY_WEIGHTS, {
        vaporPressure: 0.7,
        molecularWeight: Number.NaN
      })
    ).toEqual({
      vaporPressure: 0.7,
      molecularWeight: 0.3,
      xlogp: 0.2
    })
  })
})
