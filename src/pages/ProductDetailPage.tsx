import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { ErrorState } from '../components/ErrorState'
import { Header } from '../components/Header'
import { useProduct } from '../hooks/useProduct'

interface DetailLocationState {
  from?: string
}

export function ProductDetailPage() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { product, isLoading, error, retry } = useProduct(id)
  const from = (location.state as DetailLocationState | null)?.from ?? '/'

  return (
    <>
      <Header />
      <main className="detail-page">
        <button className="back-button" type="button" onClick={() => navigate(from)}>
          ← Back to products
        </button>

        {isLoading ? (
          <div className="detail-skeleton" aria-label="Loading product" aria-busy="true">
            <div className="skeleton detail-image-skeleton" />
            <div className="detail-skeleton-copy">
              <div className="skeleton skeleton-label" />
              <div className="skeleton detail-title-skeleton" />
              <div className="skeleton skeleton-price" />
            </div>
          </div>
        ) : error || !product ? (
          <ErrorState message={error ?? 'This product does not exist.'} onRetry={retry} />
        ) : (
          <article className="product-detail">
            <div className="detail-image-wrap">
              <img src={product.images[0] ?? product.thumbnail} alt={product.title} />
            </div>
            <div className="detail-copy">
              <p className="eyebrow">{product.category.replaceAll('-', ' ')}</p>
              <h1>{product.title}</h1>
              <div className="detail-summary">
                <strong>${product.price.toFixed(2)}</strong>
                <span aria-label={`${product.rating} out of 5 stars`}>
                  <span className="filter-star" aria-hidden="true">★</span> {product.rating.toFixed(1)}
                </span>
              </div>
              <p className="detail-description">{product.description}</p>
              <dl className="product-facts">
                <div><dt>Brand</dt><dd>{product.brand ?? 'Not specified'}</dd></div>
                <div><dt>Category</dt><dd>{product.category.replaceAll('-', ' ')}</dd></div>
              </dl>
            </div>
          </article>
        )}
      </main>
    </>
  )
}
