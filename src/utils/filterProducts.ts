import type { Product } from '../types/product'

interface ProductFilters {
  minPrice: number | null
  maxPrice: number | null
  ratings: number[]
  brands: string[]
}

export function filterProducts(products: Product[], filters: ProductFilters) {
  return products.filter((product) => {
    const matchesMin = filters.minPrice === null || product.price >= filters.minPrice
    const matchesMax = filters.maxPrice === null || product.price <= filters.maxPrice
    const matchesRating =
      filters.ratings.length === 0 ||
      filters.ratings.some((minimumRating) => product.rating >= minimumRating)
    const matchesBrand =
      filters.brands.length === 0 ||
      (product.brand !== undefined && filters.brands.includes(product.brand))

    return matchesMin && matchesMax && matchesRating && matchesBrand
  })
}
