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
      </div>
      <div className="product-card-body">
        <p className="product-category">{product.category.replaceAll('-', ' ')}</p>
        <h2>{product.title}</h2>
        <div className="product-meta">
          <strong>${product.price.toFixed(2)}</strong>
          <span className="rating" aria-label={`${product.rating} out of 5 stars`}>
            <span aria-hidden="true">★</span> {product.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </article>
  )
}
