// ---------------------------------------------------------------------------
// Shared domain types for Al-Rahman Printing Press
// ---------------------------------------------------------------------------

export type View = 'home' | 'store' | 'product' | 'checkout' | 'quote' | 'contact'

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  compareAtPrice: number | null
  category: string
  imageUrl: string
  colors: string[]
  sizes: string[]
  stock: number
  featured: boolean
  rating: number
  reviews: number
}

export interface CartItem {
  productId: string
  name: string
  slug: string
  price: number
  imageUrl: string
  size: string
  color: string
  quantity: number
}

export interface OrderPayload {
  customerName: string
  phone: string
  email?: string
  address: string
  city: string
  paymentMethod: 'COD' | 'BANK_TRANSFER'
  items: {
    productId: string
    size: string
    color: string
    quantity: number
  }[]
}

export interface OrderResponse {
  success: boolean
  reference?: string
  total?: number
  error?: string
}
