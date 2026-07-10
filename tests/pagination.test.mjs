import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { clampPage, getTotalPages, paginateItems } from '../src/utils/pagination.ts'

describe('pagination utilities', () => {
  it('calculates total pages and always returns at least one', () => {
    assert.equal(getTotalPages(25, 12), 3)
    assert.equal(getTotalPages(0, 12), 1)
  })

  it('clamps invalid and out-of-range page values', () => {
    assert.equal(clampPage(Number.NaN, 4), 1)
    assert.equal(clampPage(-2, 4), 1)
    assert.equal(clampPage(9, 4), 4)
  })

  it('returns the correct page slice', () => {
    assert.deepEqual(paginateItems([1, 2, 3, 4, 5], 2, 2), [3, 4])
  })
})
