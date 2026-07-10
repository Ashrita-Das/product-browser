interface StarRatingProps {
  rating: number
}

export function StarRating({ rating }: StarRatingProps) {
  const normalizedRating = Math.min(Math.max(rating, 0), 5)
  const fillPercentage = `${(normalizedRating / 5) * 100}%`

  return (
    <span className="star-rating" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
      <span className="star-rating-visual" aria-hidden="true">
        <span className="star-rating-track">★★★★★</span>
        <span className="star-rating-fill" style={{ width: fillPercentage }}>
          ★★★★★
        </span>
      </span>
      <span className="star-rating-value">{rating.toFixed(1)}</span>
    </span>
  )
}
