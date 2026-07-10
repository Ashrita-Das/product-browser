import { useCallback, useEffect, useState } from 'react'
import { getProducts } from '../api/productsApi'
import type { Product } from '../types/product'

interface ProductsState {
  products: Product[]
  isLoading: boolean
  error: string | null
}

export function useProducts(categories: string[] = []) {
  const categoriesKey = categories.join(',')
  const [requestKey, setRequestKey] = useState(0)
  const [state, setState] = useState<ProductsState>({
    products: [],
    isLoading: true,
    error: null,
  })

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      setState((current) => ({ ...current, isLoading: true, error: null }))

      try {
        const selectedCategories = categoriesKey ? categoriesKey.split(',') : []
        const response = await getProducts(selectedCategories, controller.signal)
        setState({ products: response.products, isLoading: false, error: null })
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return

        setState({
          products: [],
          isLoading: false,
          error: 'We could not load the catalogue. Please try again.',
        })
      }
    }

    void loadProducts()
    return () => controller.abort()
  }, [categoriesKey, requestKey])

  const retry = useCallback(() => setRequestKey((key) => key + 1), [])

  return { ...state, retry }
}
