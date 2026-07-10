import { useCallback, useEffect, useState } from 'react'
import { getProduct } from '../api/productsApi'
import type { Product } from '../types/product'

interface ProductState {
  product: Product | null
  isLoading: boolean
  error: string | null
}

export function useProduct(id?: string) {
  const [requestKey, setRequestKey] = useState(0)
  const [state, setState] = useState<ProductState>({
    product: null,
    isLoading: true,
    error: null,
  })

  useEffect(() => {
    if (!id) {
      setState({ product: null, isLoading: false, error: 'This product does not exist.' })
      return
    }
    const productId = id

    const controller = new AbortController()

    async function loadProduct() {
      setState({ product: null, isLoading: true, error: null })

      try {
        const product = await getProduct(productId, controller.signal)
        setState({ product, isLoading: false, error: null })
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setState({
          product: null,
          isLoading: false,
          error: 'We could not load this product. Please try again.',
        })
      }
    }

    void loadProduct()
    return () => controller.abort()
  }, [id, requestKey])

  const retry = useCallback(() => setRequestKey((key) => key + 1), [])
  return { ...state, retry }
}
