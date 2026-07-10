import type { Product } from '../types/product'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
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
        {product.brand && <p className="product-brand">{product.brand}</p>}
        <h2>{product.title}</h2>
        <div className="product-meta">
          <strong>${product.price.toFixed(2)}</strong>
        </div>
      </div>
    </article>
  )
}
