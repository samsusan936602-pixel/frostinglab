import { Suspense } from "react";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";
import ProductCard from "@/components/product/ProductCard";
import FadeIn from "@/components/animations/FadeIn";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop All Products",
  description: "Browse our complete collection of premium baking and cake decorating tools.",
};

export default function ShopPage() {
  return (
    <div className="bg-frost min-h-screen">
      {/* Header */}
      <div className="relative isolate overflow-hidden bg-vanilla py-12">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/home/frostinglab-hero-campaign.png" alt="" className="h-full w-full object-cover object-[72%_center] opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-vanilla via-vanilla/85 to-vanilla/45" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h1 className="text-display text-5xl font-bold text-cocoa mb-3">
              Shop All Products
            </h1>
            <p className="text-stone max-w-2xl">
              Browse our complete collection of premium baking and cake decorating tools.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-16 z-30 glass border-b border-border py-3">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <Link
              href="/shop"
              className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium bg-berry text-white"
            >
              All ({products.length})
            </Link>
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/shop/${cat.slug}`}
                  className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium bg-vanilla text-cocoa hover:bg-berry hover:text-white transition-colors"
                >
                  {cat.shortName} ({count})
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <Suspense fallback={<div className="text-center py-20 text-stone">Loading products...</div>}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {products.map((product, i) => (
              <FadeIn key={product.id} delay={(i % 8) * 0.05}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        </Suspense>
      </div>
    </div>
  );
}
