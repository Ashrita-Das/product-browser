export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Shop Now home">
        <span className="brand-mark" aria-hidden="true">S</span>
        <span>Shop Now</span>
      </a>

      <div className="header-search" role="search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 4 4" />
        </svg>
        <input type="search" placeholder="Search Products" aria-label="Search products" />
      </div>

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
