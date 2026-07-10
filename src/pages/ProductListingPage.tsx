import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ErrorState } from '../components/ErrorState'
import { FilterSidebar } from '../components/FilterSidebar'
import { Header } from '../components/Header'
import { Pagination } from '../components/Pagination'
import { ProductGrid } from '../components/ProductGrid'
import { useCategories } from '../hooks/useCategories'
import { useProducts } from '../hooks/useProducts'
import { filterProducts } from '../utils/filterProducts'
import { clampPage, getTotalPages, paginateItems } from '../utils/pagination'

function parsePrice(value: string) {
  if (value === '') return null
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null
}

export function ProductListingPage() {
  const pageSize = 12
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedCategories = useMemo(() => {
    const categories = searchParams.get('categories')
    if (categories) return categories.split(',').filter(Boolean)
    const legacyCategory = searchParams.get('category')
    return legacyCategory ? [legacyCategory] : []
  }, [searchParams])
  const minPriceValue = searchParams.get('minPrice') ?? ''
  const maxPriceValue = searchParams.get('maxPrice') ?? ''
  const searchQuery = searchParams.get('q') ?? ''
  const selectedRatings = useMemo<string[]>(() => {
    const ratings = searchParams.get('ratings') ?? searchParams.get('rating') ?? ''
    return ratings.split(',').filter((rating) => rating === '3' || rating === '4')
  }, [searchParams])
  const selectedBrands = useMemo(
    () => searchParams.get('brands')?.split(',').filter(Boolean) ?? [],
    [searchParams],
  )
  const minPrice = parsePrice(minPriceValue)
  const maxPrice = parsePrice(maxPriceValue)
  const priceError =
    minPrice !== null && maxPrice !== null && minPrice > maxPrice
      ? 'Minimum price cannot exceed maximum price.'
      : null

  const { products, isLoading, error, retry } = useProducts(selectedCategories)
  const categoriesState = useCategories()
  const brands = useMemo(
    () => [...new Set(products.map((product) => product.brand).filter(Boolean))].sort() as string[],
    [products],
  )
  const filteredProducts = useMemo(
    () => priceError
      ? []
      : filterProducts(products, {
          minPrice,
          maxPrice,
          ratings: selectedRatings.map(Number),
          brands: selectedBrands,
          query: searchQuery,
        }),
    [products, minPrice, maxPrice, selectedRatings, selectedBrands, searchQuery, priceError],
  )
  const requestedPage = Number(searchParams.get('page') ?? '1')
  const totalPages = getTotalPages(filteredProducts.length, pageSize)
  const currentPage = clampPage(requestedPage, totalPages)
  const visibleProducts = paginateItems(filteredProducts, currentPage, pageSize)

  useEffect(() => {
    if (!isFiltersOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsFiltersOpen(false)
    }

    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = previousOverflow
    }
  }, [isFiltersOpen])

  function updateParam(name: string, value: string) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (value) next.set(name, value)
      else next.delete(name)
      next.delete('page')
      return next
    })
  }

  function handleCategoryToggle(category: string) {
    const nextCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((item) => item !== category)
      : [...selectedCategories, category]

    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (nextCategories.length) next.set('categories', nextCategories.join(','))
      else next.delete('categories')
      next.delete('category')
      next.delete('brands')
      next.delete('page')
      return next
    })
  }

  function handleBrandToggle(brand: string) {
    const nextBrands = selectedBrands.includes(brand)
      ? selectedBrands.filter((item) => item !== brand)
      : [...selectedBrands, brand]
    updateParam('brands', nextBrands.join(','))
  }

  function handleRatingToggle(rating: string) {
    const nextRatings = selectedRatings.includes(rating)
      ? selectedRatings.filter((item) => item !== rating)
      : [...selectedRatings, rating]

    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (nextRatings.length) next.set('ratings', nextRatings.join(','))
      else next.delete('ratings')
      next.delete('rating')
      next.delete('page')
      return next
    })
  }

  function handlePriceApply(nextMinPrice: string, nextMaxPrice: string) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (nextMinPrice) next.set('minPrice', nextMinPrice)
      else next.delete('minPrice')
      if (nextMaxPrice) next.set('maxPrice', nextMaxPrice)
      else next.delete('maxPrice')
      next.delete('page')
      return next
    })
  }

  function clearFilters() {
    setSearchParams({})
  }

  function handlePageChange(page: number) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (page === 1) next.delete('page')
      else next.set('page', String(page))
      return next
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>

        <div className="catalogue-layout">
          <button className="mobile-filter-trigger" type="button" onClick={() => setIsFiltersOpen(true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 6h16M7 12h10M10 18h4" />
            </svg>
            Filters
          </button>

          <div className={`filter-drawer${isFiltersOpen ? ' open' : ''}`}>
            <FilterSidebar
              categories={categoriesState.categories}
              categoriesError={categoriesState.error}
              categoriesLoading={categoriesState.isLoading}
              selectedCategories={selectedCategories}
              minPrice={minPriceValue}
              maxPrice={maxPriceValue}
              selectedRatings={selectedRatings}
              brands={brands}
              selectedBrands={selectedBrands}
              priceError={priceError}
              onCategoryToggle={handleCategoryToggle}
              onPriceApply={handlePriceApply}
              onRatingToggle={handleRatingToggle}
              onBrandToggle={handleBrandToggle}
              onClear={clearFilters}
              onClose={() => setIsFiltersOpen(false)}
            />
          </div>
          {isFiltersOpen && (
            <button
              className="filter-backdrop"
              type="button"
              aria-label="Close filters"
              onClick={() => setIsFiltersOpen(false)}
            />
          )}

          <div className="catalogue-results">
            {error ? (
              <ErrorState message={error} onRetry={retry} />
            ) : filteredProducts.length === 0 && !isLoading ? (
              <section className="status-card">
                <h2>{priceError ? 'Check your price range' : 'No products found'}</h2>
                <p>{priceError ?? 'Try clearing or adjusting your filters.'}</p>
              </section>
            ) : (
              <>
                <ProductGrid products={visibleProducts} isLoading={isLoading} />
                {!isLoading && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
