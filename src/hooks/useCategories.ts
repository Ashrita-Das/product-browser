import { useEffect, useState } from 'react'
import { getCategories } from '../api/productsApi'
import type { Category } from '../types/product'

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadCategories() {
      try {
        const response = await getCategories(controller.signal)
        setCategories(response)
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setError('Categories are unavailable right now.')
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    void loadCategories()
    return () => controller.abort()
  }, [])

  return { categories, isLoading, error }
}
