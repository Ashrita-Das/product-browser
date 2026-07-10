import type { Category, Product, ProductListResponse } from '../types/product'
import { apiRequest } from './client'

export async function getProducts(categories: string[] = [], signal?: AbortSignal) {
  if (categories.length === 0) {
    return apiRequest<ProductListResponse>('/products?limit=0', signal)
  }

  const responses = await Promise.all(
    categories.map((category) =>
      apiRequest<ProductListResponse>(
        `/products/category/${encodeURIComponent(category)}?limit=0`,
        signal,
      ),
    ),
  )
  const products = responses.flatMap((response) => response.products)

  return { products, total: products.length, skip: 0, limit: products.length }
}

export function getCategories(signal?: AbortSignal) {
  return apiRequest<Category[]>('/products/categories', signal)
}

export function getProduct(id: string, signal?: AbortSignal) {
  return apiRequest<Product>(`/products/${encodeURIComponent(id)}`, signal)
}

export function searchProducts(query: string, signal?: AbortSignal) {
  return apiRequest<ProductListResponse>(
    `/products/search?q=${encodeURIComponent(query)}&limit=6`,
    signal,
  )
}
