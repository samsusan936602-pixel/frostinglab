"use client";

import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
export default function CartPage() {
  const { items, updateQuantity, removeItem, cartTotal } = useCartStore();
  const total = cartTotal();
  const remaining = siteConfig.shipping.freeThreshold - total;
  const freeShippingMet = total >= siteConfig.shipping.freeThreshold;
  const shipping = freeShippingMet ? 0 : siteConfig.shipping.flatRate;
  const grandTotal = total + shipping;

  if (items.length === 0) {
    return (
      <div className="bg-frost min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="h-16 w-16 text-stone mx-auto mb-4" />
          <h1 className="text-display text-3xl font-bold text-cocoa mb-3">
            Your cart is empty
          </h1>
          <p className="text-stone mb-6">Start shopping to add items to your cart.</p>
          <Link href="/shop" className="btn-primary">
            Browse Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-5xl font-bold text-cocoa">Shopping Cart</h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2">
            <div className="bg-frost rounded-2xl border border-border overflow-hidden">
              {items.map((item, i) => {
                const variant = item.product.variants.find((v) => v.id === item.variantId);
                return (
                  <div
                    key={item.variantId}
                    className={`flex gap-4 p-4 ${i > 0 ? "border-t border-border" : ""}`}
                  >
                    <Link href={`/product/${item.product.slug}`} className="flex-shrink-0">
                      <div className="h-24 w-24 rounded-lg overflow-hidden bg-vanilla">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.product.images[0]?.src} alt={item.product.title} className="w-full h-full object-cover" />
                      </div>
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link href={`/product/${item.product.slug}`}>
                        <h3 className="font-medium text-cocoa hover:text-berry truncate">
                          {item.product.title}
                        </h3>
                      </Link>
                      <p className="text-sm text-stone mt-1">{variant?.title}</p>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex items-center gap-1 border border-border rounded-lg">
                          <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="p-1.5 text-cocoa hover:text-berry">
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="p-1.5 text-cocoa hover:text-berry">
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button onClick={() => removeItem(item.variantId)} className="text-sm text-stone hover:text-red-500 flex items-center gap-1">
                          <Trash2 className="h-3 w-3" /> Remove
                        </button>
                      </div>
                    </div>
                    <p className="font-bold text-cocoa whitespace-nowrap">
                      {formatPrice((variant?.price ?? item.product.price) * item.quantity)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-vanilla rounded-2xl p-6 sticky top-20">
              <h2 className="text-display text-xl font-bold text-cocoa mb-4">Order Summary</h2>
              {!freeShippingMet && (
                <div className="bg-butter/20 text-butter-dark text-sm rounded-lg p-3 mb-4">
                  Add {formatPrice(remaining)} more for FREE shipping!
                </div>
              )}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-stone">Subtotal</span>
                  <span className="font-medium text-cocoa">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-stone">Shipping</span>
                  <span className="font-medium text-cocoa">
                    {shipping === 0 ? "FREE" : formatPrice(shipping)}
                  </span>
                </div>
              </div>
              <div className="border-t border-border pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-cocoa">Total</span>
                  <span className="text-2xl font-bold text-cocoa">{formatPrice(grandTotal)}</span>
                </div>
              </div>
              <Link href="/checkout" className="btn-primary w-full justify-center">
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/shop" className="btn-secondary w-full justify-center mt-3">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
