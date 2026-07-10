# Shop Now

A responsive product listing and detail application built for the Leegality Frontend Engineer assessment. It uses [DummyJSON](https://dummyjson.com/docs/products) as its read-only backend and supports combined filtering, search suggestions, pagination, and state-preserving navigation.

## Features

- Responsive product grid and mobile filter drawer
- Multi-select category and brand filters
- Price range and customer-rating filters
- Combined client-side filtering
- Debounced product search with suggestions
- URL-backed filters, search, and pagination
- Product detail pages with loading and error states
- Back navigation that restores the exact listing state
- Keyboard-accessible controls and skip navigation

## Technology

- React 19 and TypeScript
- Vite
- React Router
- Native Fetch API
- Plain CSS
- Node's built-in test runner
- Oxlint

## Local setup

Requirements: Node.js 22.18 or newer and npm. The test suite uses Node's native TypeScript support.

```bash
git clone https://github.com/Ashrita-Das/product-browser.git
cd product-browser
npm install
npm run dev
```

Open `http://localhost:5173`.

## Commands

```bash
npm run dev       # Start the development server
npm run lint      # Run static analysis
npm run test      # Run unit tests
npm run build     # Type-check and create a production build
npm run check     # Run lint, tests, and build together
npm run preview   # Preview the production build
```

## Architecture

```text
src/
├── api/          Typed API client and product endpoints
├── components/   Reusable UI components
├── hooks/        Product and category request state
├── pages/        Listing and product-detail routes
├── types/        Shared TypeScript models
└── utils/        Pure filtering and pagination logic
tests/            Business-logic unit tests
```

DummyJSON acts as the backend. Products are fetched with `limit=0` so price, rating, and brand filtering operate over the complete selected catalogue. When categories are selected, their category endpoints are requested and the results are merged.

The URL is the source of truth for listing state:

```text
/?categories=beauty,fragrances&minPrice=10&ratings=4&brands=Essence&page=2&q=mascara
```

This makes filtered views shareable, preserves state across refreshes, and allows browser Back and Forward navigation to behave naturally.

## Filtering rules

- Different filter groups use AND logic.
- Multiple categories and brands use OR logic within their group.
- Rating thresholds use OR logic; no selection means all ratings.
- Minimum and maximum prices are inclusive.
- Price changes apply only after clicking Apply.
- Any filter or search change resets pagination.

## API endpoints

- `GET /products?limit=0`
- `GET /products/categories`
- `GET /products/category/:category?limit=0`
- `GET /products/:id`
- `GET /products/search?q=:query&limit=6`

Requests are cancellable with `AbortController`, and the UI provides loading, empty, error, and retry states.

## Testing

The test suite covers the highest-risk pure logic:

- Combined price, rating, brand, and search filtering
- OR behavior within multi-select filters
- Category and description search normalization
- Page-count calculation
- Invalid page clamping
- Correct page slicing

Run all quality checks with:

```bash
npm run check
```

## Assumptions and decisions

- DummyJSON is the supplied backend; a custom server or database is outside scope.
- Product IDs remain numeric because the detail API is ID-based.
- Search suggestions are debounced by 350ms and begin after two characters.
- Twelve products are shown per page.
- Cart and profile controls are presentational because their workflows are outside the assessment.
- URL parameters are preferred over global state management for durable listing state.

## Deployment

- https://product-browser-ruddy.vercel.app/


## Improvements with more time

- Automated accessibility checks
- Search-keyboard navigation with active-option highlighting
- Image gallery and product review display
- Server-side filtering and pagination for a production-size catalogue
- Filter tabs showing in plp for easy filtering
- Add to cart and login functionality
