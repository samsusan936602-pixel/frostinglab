import { Suspense } from "react";
import { products, featuredProducts } from "@/lib/data/products";
import { categories } from "@/config/site";
import ProductCard from "@/components/product/ProductCard";
import FadeIn from "@/components/animations/FadeIn";
import Marquee from "@/components/ui/Marquee";
import PaymentIcons from "@/components/payment/PaymentIcons";
import { siteConfig } from "@/config/site";
import { Truck, ShieldCheck, RotateCcw, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-vanilla via-frost to-vanilla">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/home/frostinglab-hero-campaign.png"
            alt=""
            className="h-full w-full object-cover object-[68%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-vanilla/95 via-vanilla/70 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-2xl">
            <FadeIn>
              <span className="inline-flex items-center gap-2 bg-berry/10 text-berry px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                <Sparkles className="h-4 w-4" />
                Premium Baking & Cake Decorating Tools
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h1 className="text-display text-5xl lg:text-7xl font-bold text-cocoa leading-[1.1] mb-6">
                Bake with <span className="text-berry">passion</span>,<br />
                decorate with <span className="text-butter-dark">precision</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-lg text-stone mb-8 max-w-lg">
                Professional-grade piping tools, turntables, molds, and more.
                Everything you need to create stunning cakes and pastries.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="flex flex-wrap gap-4">
                <Link href="/shop" className="btn-primary">
                  Shop All Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/shop/piping-tools" className="btn-secondary">
                  Explore Piping Tools
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. Trust Bar */}
      <section className="bg-cocoa text-frost py-4">
        <Marquee className="py-2">
          {[
            { icon: Truck, text: "Free Shipping over $50" },
            { icon: RotateCcw, text: "7-Day Easy Returns" },
            { icon: ShieldCheck, text: "Secure Checkout" },
            { icon: Sparkles, text: "Premium Quality" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-sm font-medium">
              <item.icon className="h-4 w-4 text-butter" />
              <span>{item.text}</span>
              <span className="text-frost/30 ml-4">•</span>
            </div>
          ))}
        </Marquee>
      </section>

      {/* 3. Category Tiles */}
      <section className="py-20 bg-frost">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-display text-4xl font-bold text-cocoa mb-3">
                Shop by Category
              </h2>
              <p className="text-stone max-w-2xl mx-auto">
                From piping to packaging, find the perfect tools for every baking project
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
            {categories.map((cat, i) => (
              <FadeIn key={cat.slug} delay={i * 0.05}>
                <Link
                  href={`/shop/${cat.slug}`}
                  className="group block card-shadow rounded-2xl overflow-hidden bg-vanilla hover:bg-butter/10 transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-frost">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={products.find((p) => p.category === cat.slug)?.images[0]?.src}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-cocoa group-hover:text-berry transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-stone mt-1 line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="py-20 bg-vanilla">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-display text-4xl font-bold text-cocoa mb-2">
                  Featured Products
                </h2>
                <p className="text-stone">Handpicked favorites our customers love</p>
              </div>
              <Link href="/shop" className="text-sm font-medium text-berry hover:text-berry-dark flex items-center gap-1">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {featuredProducts.slice(0, 4).map((product, i) => (
              <FadeIn key={product.id} delay={i * 0.05}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Content Guide */}
      <section className="py-20 bg-frost">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Beginner's Guide to Piping", desc: "Master the basics of buttercream piping with our essential tips and techniques.", tag: "Guide", image: "/images/home/frostinglab-guide-piping.png", alt: "Buttercream piping tools and a decorated cupcake" },
              { title: "Choosing the Right Turntable", desc: "Find the perfect cake turntable for your decorating style and budget.", tag: "Tips", image: "/images/home/frostinglab-guide-turntable.png", alt: "A frosted cake on a cake turntable" },
              { title: "Silicone vs Metal Molds", desc: "Compare materials and learn which mold works best for your baking needs.", tag: "Compare", image: "/images/home/frostinglab-guide-molds.png", alt: "Silicone and metal baking molds with a bundt cake" },
            ].map((article, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="group card-shadow rounded-2xl overflow-hidden bg-vanilla">
                  <div className="aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={article.image} alt={article.alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <span className="inline-block bg-butter/20 text-butter-dark text-xs font-bold px-3 py-1 rounded-full mb-4">
                      {article.tag}
                    </span>
                    <h3 className="text-display text-xl font-bold text-cocoa mb-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-stone mb-4">{article.desc}</p>
                    <span className="text-sm font-medium text-berry flex items-center gap-1">
                      Read More <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Brand Proof */}
      <section className="py-20 bg-cocoa text-frost">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-display text-4xl font-bold mb-4">
                Trusted by Bakers Everywhere
              </h2>
              <div className="flex flex-wrap items-center justify-center gap-8 mt-8">
                {[
                  { num: "85+", label: "Products" },
                  { num: "10K+", label: "Happy Bakers" },
                  { num: "4.9", label: "Avg Rating" },
                  { num: "50", label: "States Shipped" },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="text-display text-4xl font-bold text-butter">{stat.num}</p>
                    <p className="text-sm text-frost/60 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 7. Brand Story */}
      <section className="py-20 bg-vanilla">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn y={0}>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden card-shadow">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/home/frostinglab-story-studio.png"
                  alt="FrostingLab workshop"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div>
                <span className="inline-block bg-berry/10 text-berry px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                  Our Story
                </span>
                <h2 className="text-display text-4xl font-bold text-cocoa mb-4">
                  Born from a love of baking
                </h2>
                <p className="text-stone mb-4 leading-relaxed">
                  FrostingLab was founded with a simple mission: to provide bakers
                  of all skill levels with professional-quality decorating tools
                  at accessible prices. We carefully curate every product in our
                  catalog to ensure it meets our standards for quality, durability,
                  and performance.
                </p>
                <p className="text-stone mb-6 leading-relaxed">
                  From your first piping bag to professional-grade turntables, we
                  are here to support your baking journey every step of the way.
                </p>
                <Link href="/about" className="btn-primary">
                  Learn More About Us
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 8. Newsletter */}
      <section className="py-20 bg-frost">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-display text-4xl font-bold text-cocoa mb-3">
              Get 10% Off Your First Order
            </h2>
            <p className="text-stone mb-6">
              Subscribe to our newsletter for exclusive deals, baking tips, and new product alerts.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-field flex-1"
                required
              />
              <button type="submit" className="btn-primary justify-center">
                Subscribe
              </button>
            </form>
            <p className="text-xs text-stone mt-4">
              By subscribing, you agree to our{" "}
              <Link href="/policies/privacy" className="underline hover:text-berry">Privacy Policy</Link>
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
