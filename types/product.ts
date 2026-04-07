export interface Review {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

export interface ProductDimensions {
  width: number
  height: number
  depth: number
}

export interface Product {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  tags: string[]
  brand: string
  sku: string
  thumbnail: string
  images: string[]
  availabilityStatus: string
  warrantyInformation: string
  shippingInformation: string
  returnPolicy: string
  reviews: Review[]
  dimensions: ProductDimensions
}

export interface ProductsResponse {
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

export interface ProductsParams {
  page?: number
  search?: string
  category?: string
}