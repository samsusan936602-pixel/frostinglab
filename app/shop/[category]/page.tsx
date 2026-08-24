import { products } from "@/lib/data/products";
import { categories } from "@/config/site";
import ProductCard from "@/components/product/ProductCard";
import FadeIn from "@/components/animations/FadeIn";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";

export function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = categories.find((c) => c.slug === category);
  if (!cat) return { title: "Category Not Found" };
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = categories.find((c) => c.slug === category);
  if (!cat) notFound();

  const categoryProducts = products.filter((p) => p.category === category);

  return (
    <div className="bg-frost min-h-screen">
      <div className="relative isolate overflow-hidden bg-vanilla py-12">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/home/frostinglab-hero-campaign.png" alt="" className="h-full w-full object-cover object-[72%_center] opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-vanilla via-vanilla/85 to-vanilla/45" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <nav className="text-sm text-stone mb-4">
              <Link href="/" className="hover:text-berry">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/shop" className="hover:text-berry">Shop</Link>
              <span className="mx-2">/</span>
              <span className="text-cocoa">{cat.name}</span>
            </nav>
            <h1 className="text-display text-5xl font-bold text-cocoa mb-3">
              {cat.name}
            </h1>
            <p className="text-stone max-w-2xl">{cat.description}</p>
          </FadeIn>
        </div>
      </div>

      <div className="sticky top-16 z-30 glass border-b border-border py-3">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <Link
              href="/shop"
              className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium bg-vanilla text-cocoa hover:bg-berry hover:text-white transition-colors"
            >
              All ({products.length})
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/shop/${c.slug}`}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  c.slug === category
                    ? "bg-berry text-white"
                    : "bg-vanilla text-cocoa hover:bg-berry hover:text-white"
                }`}
              >
                {c.shortName} ({products.filter((p) => p.category === c.slug).length})
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <Suspense fallback={<div className="text-center py-20 text-stone">Loading...</div>}>
          {categoryProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {categoryProducts.map((product, i) => (
                <FadeIn key={product.id} delay={(i % 8) * 0.05}>
                  <ProductCard product={product} />
                </FadeIn>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-stone mb-4">No products found in this category.</p>
              <Link href="/shop" className="btn-primary">Browse All Products</Link>
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
}
