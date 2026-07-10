import type { ProductListResponse } from '../types/product'
import { apiRequest } from './client'

export function getProducts(signal?: AbortSignal) {
  return apiRequest<ProductListResponse>('/products?limit=0', signal)
}
