"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { useCartStore, useToastStore } from "@/lib/store";
import type { Product } from "@/lib/types";
import { ShoppingBag } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);
  const discount = product.compareAtPrice
    ? calculateDiscount(product.compareAtPrice, product.price)
    : 0;

  const firstAvailable = product.variants.find((v) => v.available) ?? product.variants[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (firstAvailable) {
      addItem(product, firstAvailable.id);
      addToast(`${product.title} added to cart`);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group card-shadow rounded-2xl overflow-hidden bg-frost flex flex-col h-full"
    >
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden bg-vanilla">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]?.src}
            alt={product.images[0]?.alt || product.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {discount > 0 && (
            <span className="absolute top-2 left-2 bg-berry text-white text-xs font-bold px-2 py-1 rounded-full">
              -{discount}%
            </span>
          )}
          <button
            onClick={handleQuickAdd}
            className="absolute bottom-2 right-2 bg-frost/90 backdrop-blur p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-berry hover:text-white"
            aria-label="Quick add to cart"
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <Link href={`/product/${product.slug}`} className="block">
          <h3 className="text-sm font-medium text-cocoa line-clamp-2 hover:text-berry transition-colors min-h-[2.5rem] leading-tight">
            {product.title}
          </h3>
        </Link>
        <div className="mt-auto pt-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-cocoa">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-sm text-stone line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
          {product.variants[0]?.available === false && (
            <span className="text-xs text-stone bg-vanilla px-2 py-0.5 rounded-full">
              Out of stock
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
