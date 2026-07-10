export interface Product {
  id: number
  title: string
  description: string
  category: string
  price: number
  rating: number
  brand?: string
  thumbnail: string
  images: string[]
}

export interface ProductListResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export interface Category {
  slug: string
  name: string
  url: string
}
