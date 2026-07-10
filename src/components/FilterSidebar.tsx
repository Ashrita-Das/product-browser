import { useEffect, useState } from 'react'
import type { Category } from '../types/product'

interface FilterSidebarProps {
  categories: Category[]
  categoriesError: string | null
  categoriesLoading: boolean
  selectedCategories: string[]
  minPrice: string
  maxPrice: string
  selectedRatings: string[]
  brands: string[]
  selectedBrands: string[]
  priceError: string | null
  onCategoryToggle: (category: string) => void
  onPriceApply: (minPrice: string, maxPrice: string) => void
  onRatingToggle: (value: string) => void
  onBrandToggle: (brand: string) => void
  onClear: () => void
  onClose?: () => void
}

export function FilterSidebar({
  categories,
  categoriesError,
  categoriesLoading,
  selectedCategories,
  minPrice,
  maxPrice,
  selectedRatings,
  brands,
  selectedBrands,
  priceError,
  onCategoryToggle,
  onPriceApply,
  onRatingToggle,
  onBrandToggle,
  onClear,
  onClose,
}: FilterSidebarProps) {
  const [draftMinPrice, setDraftMinPrice] = useState(minPrice)
  const [draftMaxPrice, setDraftMaxPrice] = useState(maxPrice)
  const draftMin = draftMinPrice === '' ? null : Number(draftMinPrice)
  const draftMax = draftMaxPrice === '' ? null : Number(draftMaxPrice)
  const draftPriceError =
    draftMin !== null && draftMax !== null && draftMin > draftMax
      ? 'Minimum price cannot exceed maximum price.'
      : null
  const hasFilters = Boolean(
    selectedCategories.length || minPrice || maxPrice || selectedRatings.length || selectedBrands.length,
  )
  const priceChanged = draftMinPrice !== minPrice || draftMaxPrice !== maxPrice

  useEffect(() => {
    setDraftMinPrice(minPrice)
    setDraftMaxPrice(maxPrice)
  }, [minPrice, maxPrice])

  return (
    <aside className="filter-sidebar" aria-label="Product filters">
      <div className="filter-header">
        <h2>Filters</h2>
        <div className="filter-header-actions">
          <button type="button" onClick={onClear} disabled={!hasFilters}>Clear all</button>
          {onClose && (
            <button className="filter-close-button" type="button" onClick={onClose} aria-label="Close filters">
              ×
            </button>
          )}
        </div>
      </div>

      <details className="filter-accordion" open>
        <summary>CATEGORIES</summary>
        <div className="filter-content category-filter">
          {categoriesLoading ? (
            <p className="filter-message">Loading categories…</p>
          ) : (
            <div className="checkbox-list">
              {categories.map((category) => (
                <label key={category.slug}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category.slug)}
                    onChange={() => onCategoryToggle(category.slug)}
                  />
                  <span>{category.name}</span>
                </label>
              ))}
            </div>
          )}
          {categoriesError && <p className="filter-message" role="status">{categoriesError}</p>}
        </div>
      </details>

      <details className="filter-accordion">
        <summary>PRICE RANGE</summary>
        <div className="filter-content">
          <div className="price-fields">
            <label>
              <span>Minimum</span>
              <input
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                placeholder="$0"
                value={draftMinPrice}
                onChange={(event) => setDraftMinPrice(event.target.value)}
              />
            </label>
            <label>
              <span>Maximum</span>
              <input
                type="number"
                min="0"
                step="0.01"
                inputMode="decimal"
                placeholder="Any"
                value={draftMaxPrice}
                onChange={(event) => setDraftMaxPrice(event.target.value)}
              />
            </label>
          </div>
          {(draftPriceError || priceError) && (
            <p className="filter-message error" role="alert">{draftPriceError ?? priceError}</p>
          )}
          <button
            className="apply-filter-button"
            type="button"
            disabled={!priceChanged || Boolean(draftPriceError)}
            onClick={() => onPriceApply(draftMinPrice, draftMaxPrice)}
          >
            Apply
          </button>
        </div>
      </details>

      <details className="filter-accordion">
        <summary>BRAND</summary>
        <div className="filter-content brand-filter">
          {brands.length === 0 ? (
            <p className="filter-message">No brands available.</p>
          ) : (
            <div className="checkbox-list">
              {brands.map((brand) => (
                <label key={brand}>
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => onBrandToggle(brand)}
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </details>

      <details className="filter-accordion">
        <summary>CUSTOMER RATINGS</summary>
        <div className="filter-content rating-checkbox-list">
          {[4, 3].map((rating) => (
            <label key={rating}>
              <input
                type="checkbox"
                value={rating}
                checked={selectedRatings.includes(String(rating))}
                onChange={(event) => onRatingToggle(event.target.value)}
              />
              <span>{rating} <span className="filter-star" aria-hidden="true">★</span> &amp; above</span>
            </label>
          ))}
        </div>
      </details>
      
    </aside>
  )
}
