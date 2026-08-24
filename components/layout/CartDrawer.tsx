"use client";

import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function CartDrawer() {
  const { isCartOpen, closeCart, items, updateQuantity, removeItem, cartTotal } = useCartStore();
  const total = cartTotal();
  const remaining = siteConfig.shipping.freeThreshold - total;
  const freeShippingMet = total >= siteConfig.shipping.freeThreshold;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-cocoa/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: "50%" }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95, x: "50%" }}
            transition={{ type: "spring", stiffness: 400, damping: 35 }}
            className="fixed left-1/2 top-1/2 z-[70] w-[95vw] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-frost shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="text-display text-xl font-bold text-cocoa flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-berry" />
                Your Cart ({items.length})
              </h2>
              <button onClick={closeCart} className="p-1 text-stone hover:text-cocoa">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free shipping bar */}
            {items.length > 0 && (
              <div className="px-6 py-3 bg-vanilla">
                {freeShippingMet ? (
                  <p className="text-sm font-medium text-berry">
                    You qualify for FREE shipping!
                  </p>
                ) : (
                  <p className="text-sm text-stone">
                    Add <span className="font-bold text-berry">{formatPrice(remaining)}</span> more for FREE shipping
                  </p>
                )}
              </div>
            )}

            {/* Items */}
            <div className="max-h-[40vh] overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-stone mb-4">Your cart is empty</p>
                  <Link href="/shop" onClick={closeCart} className="btn-primary">
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => {
                    const variant = item.product.variants.find(
                      (v) => v.id === item.variantId
                    );
                    return (
                      <div key={item.variantId} className="flex gap-3">
                        <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-vanilla">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.product.images[0]?.src}
                            alt={item.product.images[0]?.alt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-cocoa truncate">
                            {item.product.title}
                          </p>
                          <p className="text-xs text-stone">
                            {variant?.title}
                          </p>
                          <div className="mt-2 flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                                className="p-1 rounded hover:bg-vanilla"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-8 text-center text-sm font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                                className="p-1 rounded hover:bg-vanilla"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <button
                              onClick={() => removeItem(item.variantId)}
                              className="p-1 text-stone hover:text-red-500"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm font-bold text-cocoa">
                          {formatPrice((variant?.price ?? item.product.price) * item.quantity)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border px-6 py-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-stone">Subtotal</span>
                  <span className="text-lg font-bold text-cocoa">{formatPrice(total)}</span>
                </div>
                <div className="flex gap-2">
                  <Link href="/cart" onClick={closeCart} className="btn-secondary flex-1 text-center justify-center">
                    View Cart
                  </Link>
                  <Link href="/checkout" onClick={closeCart} className="btn-primary flex-1 justify-center">
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
