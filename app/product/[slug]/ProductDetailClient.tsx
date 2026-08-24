"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { formatPrice, getFirstAvailableVariant } from "@/lib/utils";
import { useCartStore, useToastStore } from "@/lib/store";
import type { Product, Category } from "@/lib/types";
import { ShoppingBag, Minus, Plus, Check, ChevronRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";

export default function ProductDetailClient({
  product,
  category,
  related,
}: {
  product: Product;
  category?: Category;
  related: Product[];
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    getFirstAvailableVariant(product) ?? product.variants[0]?.id
  );
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);

  const variant = product.variants.find((v) => v.id === selectedVariant);

  const handleAddToCart = () => {
    if (variant) {
      addItem(product, variant.id, quantity);
      addToast(`${product.title} added to cart`);
    }
  };

  return (
    <div className="bg-frost min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-vanilla py-3">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-stone">
            <Link href="/" className="hover:text-berry">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/shop" className="hover:text-berry">Shop</Link>
            {category && (
              <>
                <ChevronRight className="h-3 w-3" />
                <Link href={`/shop/${category.slug}`} className="hover:text-berry">{category.name}</Link>
              </>
            )}
            <ChevronRight className="h-3 w-3" />
            <span className="text-cocoa truncate">{product.title}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery */}
          <div>
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-square rounded-2xl overflow-hidden bg-vanilla mb-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.images[selectedImage]?.src}
                alt={product.images[selectedImage]?.alt || product.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`flex-shrink-0 h-20 w-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      i === selectedImage ? "border-berry" : "border-transparent"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            {category && (
              <Link
                href={`/shop/${category.slug}`}
                className="text-sm font-medium text-berry hover:text-berry-dark mb-2 inline-block"
              >
                {category.name}
              </Link>
            )}
            <h1 className="text-display text-3xl lg:text-4xl font-bold text-cocoa mb-4">
              {product.title}
            </h1>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-cocoa">
                {formatPrice(variant?.price ?? product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-lg text-stone line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>

            {/* === DESCRIPTION SECTION === */}
            <div className="mb-8 pb-8 border-b border-border">
              <h2 className="text-display text-lg font-bold text-cocoa mb-3">Product Description</h2>
              <p className="text-stone leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* === SPECIFICATIONS SECTION === */}
            <div className="mb-8 pb-8 border-b border-border">
              <h2 className="text-display text-lg font-bold text-cocoa mb-4">Specifications</h2>
              <div className="bg-vanilla rounded-xl p-4 space-y-3">
                {/* Variant options */}
                <div>
                  <p className="text-sm font-semibold text-cocoa mb-2">Available Options:</p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariant(v.id)}
                        disabled={!v.available}
                        className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all ${
                          v.id === selectedVariant
                            ? "border-berry bg-berry text-white"
                            : v.available
                            ? "border-border bg-frost text-cocoa hover:border-berry"
                            : "border-border bg-vanilla text-stone line-through cursor-not-allowed"
                        }`}
                      >
                        {v.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Spec table */}
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex justify-between bg-frost rounded-lg px-3 py-2">
                    <span className="text-stone">Brand</span>
                    <span className="font-medium text-cocoa">{product.vendor || "FrostingLab"}</span>
                  </div>
                  <div className="flex justify-between bg-frost rounded-lg px-3 py-2">
                    <span className="text-stone">Category</span>
                    <span className="font-medium text-cocoa">{category?.name || "Baking Tools"}</span>
                  </div>
                  <div className="flex justify-between bg-frost rounded-lg px-3 py-2">
                    <span className="text-stone">Variants</span>
                    <span className="font-medium text-cocoa">{product.variants.length} options</span>
                  </div>
                  <div className="flex justify-between bg-frost rounded-lg px-3 py-2">
                    <span className="text-stone">Availability</span>
                    <span className={`font-medium ${variant?.available ? "text-green-600" : "text-red-500"}`}>
                      {variant?.available ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>
                </div>

                {/* Tags as specs */}
                {product.tags.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold text-cocoa mb-2">Tags:</p>
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map((tag, i) => (
                        <span key={i} className="text-xs bg-frost text-stone px-3 py-1 rounded-full border border-border">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* === PURCHASE SECTION === */}
            <div>
              {/* Quantity */}
              <div className="mb-4">
                <p className="text-sm font-semibold text-cocoa mb-2">Quantity:</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 border-2 border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 text-cocoa hover:text-berry"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 text-cocoa hover:text-berry"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  {variant?.available && (
                    <span className="text-sm text-green-600 flex items-center gap-1">
                      <Check className="h-4 w-4" /> In Stock
                    </span>
                  )}
                </div>
              </div>

              {/* Add to cart */}
              <button
                onClick={handleAddToCart}
                disabled={!variant?.available}
                className="btn-primary w-full justify-center text-lg py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="h-5 w-5" />
                {variant?.available ? "Add to Cart" : "Unavailable"}
              </button>

              {/* Trust badges */}
              <div className="mt-6 grid grid-cols-3 gap-4 pt-6 border-t border-border">
                <div className="flex flex-col items-center text-center gap-1">
                  <Truck className="h-5 w-5 text-berry" />
                  <span className="text-xs text-stone">Free Shipping $50+</span>
                </div>
                <div className="flex flex-col items-center text-center gap-1">
                  <RotateCcw className="h-5 w-5 text-berry" />
                  <span className="text-xs text-stone">7-Day Returns</span>
                </div>
                <div className="flex flex-col items-center text-center gap-1">
                  <ShieldCheck className="h-5 w-5 text-berry" />
                  <span className="text-xs text-stone">Secure Checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-16 overflow-hidden rounded-2xl bg-vanilla md:grid md:grid-cols-2">
          <div className="aspect-[16/10] md:aspect-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/home/frostinglab-story-studio.png" alt="FrostingLab baking studio" className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <span className="mb-3 text-sm font-medium text-berry">The FrostingLab Standard</span>
            <h2 className="text-display text-3xl font-bold text-cocoa mb-4">Tools for every creative finish</h2>
            <p className="text-stone leading-relaxed">From the first swirl to the final detail, discover thoughtful baking and decorating tools for making every project your own.</p>
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="text-display text-3xl font-bold text-cocoa mb-6">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
