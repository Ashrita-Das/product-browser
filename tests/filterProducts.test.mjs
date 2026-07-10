import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { filterProducts } from '../src/utils/filterProducts.ts'

const products = [
  { id: 1, title: 'Everyday Phone', description: 'A reliable smartphone', category: 'smartphones', price: 499, rating: 4.5, brand: 'Acme', thumbnail: '', images: [] },
  { id: 2, title: 'Running Shoes', description: 'Lightweight trainers', category: 'mens-shoes', price: 89, rating: 3.8, brand: 'Stride', thumbnail: '', images: [] },
  { id: 3, title: 'Desk Lamp', description: 'Warm light for reading', category: 'home-decoration', price: 35, rating: 4.7, thumbnail: '', images: [] },
]

describe('filterProducts', () => {
  it('combines price, rating, brand, and search filters', () => {
    const result = filterProducts(products, { minPrice: 100, maxPrice: 600, ratings: [4], brands: ['Acme'], query: 'phone' })
    assert.deepEqual(result.map((product) => product.id), [1])
  })

  it('uses OR logic for brands and rating thresholds', () => {
    const result = filterProducts(products, { minPrice: null, maxPrice: null, ratings: [4, 3], brands: ['Acme', 'Stride'], query: '' })
    assert.deepEqual(result.map((product) => product.id), [1, 2])
  })

  it('searches normalized category and description text', () => {
    const categoryResult = filterProducts(products, { minPrice: null, maxPrice: null, ratings: [], brands: [], query: 'home decoration' })
    const descriptionResult = filterProducts(products, { minPrice: null, maxPrice: null, ratings: [], brands: [], query: 'lightweight' })
    assert.deepEqual(categoryResult.map((product) => product.id), [3])
    assert.deepEqual(descriptionResult.map((product) => product.id), [2])
  })
})
