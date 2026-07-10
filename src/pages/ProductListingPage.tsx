import { ErrorState } from '../components/ErrorState'
import { Header } from '../components/Header'
import { ProductGrid } from '../components/ProductGrid'
import { useProducts } from '../hooks/useProducts'

export function ProductListingPage() {
  const { products, isLoading, error, retry } = useProducts()

  return (
    <>
      <Header />
      <main>
        <section className="catalogue-heading">
          <div>
            <p className="eyebrow">Curated catalogue</p>
            <h1>Find something worth keeping.</h1>
          </div>
          {!isLoading && !error && (
            <p className="result-count" aria-live="polite">
              {products.length} products
            </p>
          )}
        </section>

        {error ? (
          <ErrorState message={error} onRetry={retry} />
        ) : products.length === 0 && !isLoading ? (
          <section className="status-card">
            <h2>No products found</h2>
            <p>The catalogue is empty right now.</p>
          </section>
        ) : (
          <ProductGrid products={products} isLoading={isLoading} />
        )}
      </main>
    </>
  )
}
