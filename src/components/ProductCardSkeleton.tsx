export function ProductCardSkeleton() {
  return (
    <div className="product-card skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-image" />
      <div className="product-card-body">
        <div className="skeleton skeleton-label" />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-price" />
      </div>
    </div>
  )
}
