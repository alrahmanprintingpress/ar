'use client'

import Image from 'next/image'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { FREE_SHIPPING_THRESHOLD } from '@/lib/constants'
import { formatPKR } from '@/lib/format'
import { cartCount, cartSubtotal, useAppStore } from '@/lib/store'

export default function CartDrawer() {
  const cartOpen = useAppStore((s) => s.cartOpen)
  const setCartOpen = useAppStore((s) => s.setCartOpen)
  const navigate = useAppStore((s) => s.navigate)
  const items = useAppStore((s) => s.items)
  const updateQuantity = useAppStore((s) => s.updateQuantity)
  const removeFromCart = useAppStore((s) => s.removeFromCart)

  const count = cartCount(items)
  const subtotal = cartSubtotal(items)
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent className="w-full gap-0 border-white/10 bg-background p-0 sm:max-w-md">
        <SheetHeader className="border-b border-white/10 p-4">
          <SheetTitle className="font-display uppercase">Your Cart</SheetTitle>
          <SheetDescription className="sr-only">
            Review the items in your cart and proceed to checkout.
          </SheetDescription>
          <p className="text-sm text-muted-foreground">{count} item(s)</p>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
            <ShoppingBag className="size-12 text-muted-foreground/40" />
            <p className="font-medium">Your cart is empty</p>
            <Button variant="outline" onClick={() => navigate('store')}>
              Browse the store
            </Button>
          </div>
        ) : (
          <>
            <ul className="custom-scrollbar flex-1 divide-y divide-white/5 space-y-4 overflow-y-auto p-4">
              {items.map((item) => (
                <li key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-3">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-lg border border-white/10">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                    <div>
                      <p className="line-clamp-1 text-sm font-medium">{item.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {item.color} / {item.size}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-7"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() =>
                          updateQuantity(item.productId, item.size, item.color, item.quantity - 1)
                        }
                      >
                        <Minus className="size-3" />
                      </Button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-7"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() =>
                          updateQuantity(item.productId, item.size, item.color, item.quantity + 1)
                        }
                      >
                        <Plus className="size-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between py-0.5">
                    <p className="text-sm font-semibold text-primary">
                      {formatPKR(item.price * item.quantity)}
                    </p>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:text-destructive"
                      aria-label={`Remove ${item.name} from cart`}
                      onClick={() => removeFromCart(item.productId, item.size, item.color)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-3 border-t border-white/10 p-4">
              {remaining > 0 ? (
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">
                    Add {formatPKR(remaining)} more for free delivery
                  </p>
                  <Progress
                    value={Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)}
                    className="h-2"
                  />
                </div>
              ) : (
                <p className="flex items-center gap-1.5 text-xs font-medium text-primary">
                  <Truck className="size-3.5" /> You&apos;ve unlocked FREE delivery
                </p>
              )}

              <div className="flex justify-between font-semibold">
                <span>Subtotal</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <p className="text-xs text-muted-foreground">Shipping calculated at checkout</p>

              <Button
                size="lg"
                className="w-full font-semibold uppercase tracking-wide"
                onClick={() => navigate('checkout')}
              >
                Proceed to Checkout <ArrowRight className="size-4" />
              </Button>
              <Button variant="ghost" className="w-full" onClick={() => setCartOpen(false)}>
                Continue shopping
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
