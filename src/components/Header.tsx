import { type FormEvent, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { searchProducts } from '../api/productsApi'
import type { Product } from '../types/product'

export function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const urlQuery = new URLSearchParams(location.search).get('q') ?? ''
  const [query, setQuery] = useState(urlQuery)
  const [suggestions, setSuggestions] = useState<Product[]>([])
  const [isSuggestionsLoading, setIsSuggestionsLoading] = useState(false)
  const [isSearchFocused, setIsSearchFocused] = useState(false)

  useEffect(() => {
    setQuery(urlQuery)
  }, [urlQuery])

  useEffect(() => {
    const normalizedQuery = query.trim()

    if (normalizedQuery.length < 2) {
      setSuggestions([])
      setIsSuggestionsLoading(false)
      return
    }

    const controller = new AbortController()
    const timeoutId = window.setTimeout(async () => {
      setIsSuggestionsLoading(true)

      try {
        const response = await searchProducts(normalizedQuery, controller.signal)
        setSuggestions(response.products)
      } catch (error) {
        if (!(error instanceof DOMException && error.name === 'AbortError')) {
          setSuggestions([])
        }
      } finally {
        if (!controller.signal.aborted) setIsSuggestionsLoading(false)
      }
    }, 350)

    return () => {
      window.clearTimeout(timeoutId)
      controller.abort()
    }
  }, [query])

  function navigateToSearch(searchQuery: string) {
    const next = location.pathname === '/'
      ? new URLSearchParams(location.search)
      : new URLSearchParams()
    const normalizedQuery = searchQuery.trim()

    if (normalizedQuery) next.set('q', normalizedQuery)
    else next.delete('q')
    next.delete('page')
    setIsSearchFocused(false)
    navigate({ pathname: '/', search: next.toString() })
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    navigateToSearch(query)
  }

  function handleSuggestionSelect(product: Product) {
    setQuery(product.title)
    navigateToSearch(product.title)
  }

  const showSuggestions = isSearchFocused && query.trim().length >= 2

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Shop Now home">
        <span className="brand-mark" aria-hidden="true">S</span>
        <span>Shop Now</span>
      </a>

      <form className="header-search" role="search" onSubmit={handleSearch}>
        <button type="submit" aria-label="Search products">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 4 4" />
          </svg>
        </button>
        <input
          type="search"
          placeholder="Search Products"
          aria-label="Search products"
          aria-autocomplete="list"
          aria-controls="product-search-suggestions"
          aria-expanded={showSuggestions}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setIsSearchFocused(false)}
        />

        {showSuggestions && (
          <div className="search-suggestions" id="product-search-suggestions" role="listbox">
            {isSuggestionsLoading ? (
              <p>Searching…</p>
            ) : suggestions.length > 0 ? (
              suggestions.map((product) => (
                <button
                  className="search-suggestion"
                  type="button"
                  role="option"
                  aria-selected="false"
                  key={product.id}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => handleSuggestionSelect(product)}
                >
                  <img src={product.thumbnail} alt="" />
                  <span>
                    <strong>{product.title}</strong>
                    <small>{product.category.replaceAll('-', ' ')}</small>
                  </span>
                  <b>${product.price.toFixed(2)}</b>
                </button>
              ))
            ) : (
              <p>No matching products</p>
            )}
          </div>
        )}
      </form>

      <div className="header-actions">
        <button type="button" aria-label="Shopping cart">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20 7H6" />
            <circle cx="10" cy="20" r="1" />
            <circle cx="17" cy="20" r="1" />
          </svg>
        </button>
        <button type="button" aria-label="Profile">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
          </svg>
        </button>
      </div>
    </header>
  )
}
