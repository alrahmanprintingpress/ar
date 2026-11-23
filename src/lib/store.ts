import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, Product, View } from './types'

interface AppState {
  // Navigation (client-side view switching within the single route)
  view: View
  activeProductId: string | null
  navigate: (view: View, productId?: string) => void

  // Retail store search (shared between the header search bar and the store view)
  storeSearch: string
  setStoreSearch: (query: string) => void

  // Cart drawer
  cartOpen: boolean
  setCartOpen: (open: boolean) => void

  // Cart line items
  items: CartItem[]
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void
  removeFromCart: (productId: string, size: string, color: string) => void
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void
  clearCart: () => void
}

const lineKey = (i: Pick<CartItem, 'productId' | 'size' | 'color'>) =>
  `${i.productId}__${i.size}__${i.color}`

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      view: 'home',
      activeProductId: null,
      navigate: (view, productId) =>
        set({ view, activeProductId: productId ?? null, cartOpen: false }),

      storeSearch: '',
      setStoreSearch: (query) => set({ storeSearch: query }),

      cartOpen: false,
      setCartOpen: (open) => set({ cartOpen: open }),

      items: [],
      addToCart: (product, size, color, quantity = 1) =>
        set((state) => {
          const k = lineKey({ productId: product.id, size, color })
          const existing = state.items.find((i) => lineKey(i) === k)
          if (existing) {
            return {
              items: state.items.map((i) =>
                lineKey(i) === k ? { ...i, quantity: Math.min(i.quantity + quantity, 99) } : i
              ),
            }
          }
          return {
            items: [
              ...state.items,
              {
                productId: product.id,
                name: product.name,
                slug: product.slug,
                price: product.price,
                imageUrl: product.imageUrl,
                size,
                color,
                quantity,
              },
            ],
          }
        }),
      removeFromCart: (productId, size, color) =>
        set((state) => ({
          items: state.items.filter((i) => lineKey(i) !== lineKey({ productId, size, color })),
        })),
      updateQuantity: (productId, size, color, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => lineKey(i) !== lineKey({ productId, size, color }))
              : state.items.map((i) =>
                  lineKey(i) === lineKey({ productId, size, color })
                    ? { ...i, quantity: Math.min(quantity, 99) }
                    : i
                ),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'alrahman-store',
      // Persist only the cart items — navigation resets to Home on reload (SEO friendly)
      partialize: (state) => ({ items: state.items }),
    }
  )
)

export const cartCount = (items: CartItem[]) => items.reduce((s, i) => s + i.quantity, 0)

export const cartSubtotal = (items: CartItem[]) =>
  items.reduce((s, i) => s + i.quantity * i.price, 0)
