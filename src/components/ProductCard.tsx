import { Link, useLocation } from 'react-router-dom'
import type { Product } from '../types/product'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const location = useLocation()

  return (
    <Link
      className="product-card-link"
      to={`/product/${product.id}`}
      state={{ from: `${location.pathname}${location.search}` }}
      aria-label={`View ${product.title}`}
    >
      <article className="product-card">
      <div className="product-image-wrap">
        <img
          className="product-image"
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
        />
        <span className="image-rating" aria-label={`${product.rating} out of 5 stars`}>
          <span aria-hidden="true">★</span> {product.rating.toFixed(1)}
        </span>
      </div>
      <div className="product-card-body">
        <p className="product-brand" aria-hidden={!product.brand}>
          {product.brand ?? '\u00A0'}
        </p>
        <h2>{product.title}</h2>
        <div className="product-meta">
          <strong>${product.price.toFixed(2)}</strong>
        </div>
      </div>
      </article>
    </Link>
  )
}
