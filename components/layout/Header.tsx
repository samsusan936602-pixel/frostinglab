"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Menu, X, Search, User } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { categories, siteConfig } from "@/config/site";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = useCartStore((s) => s.cartCount());
  const openCart = useCartStore((s) => s.openCart);

  return (
    <header className="sticky top-0 z-50 glass border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-display text-2xl font-bold text-berry">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-cocoa hover:text-berry transition-colors">
              Home
            </Link>
            <Link href="/shop" className="text-sm font-medium text-cocoa hover:text-berry transition-colors">
              Shop
            </Link>
            {categories.slice(0, 5).map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop/${cat.slug}`}
                className="text-sm font-medium text-cocoa hover:text-berry transition-colors"
              >
                {cat.shortName}
              </Link>
            ))}
            <Link href="/about" className="text-sm font-medium text-cocoa hover:text-berry transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-sm font-medium text-cocoa hover:text-berry transition-colors">
              Contact
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              className="p-2 text-cocoa hover:text-berry transition-colors"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link
              href="/auth/login"
              className="p-2 text-cocoa hover:text-berry transition-colors"
              aria-label="Account"
            >
              <User className="h-5 w-5" />
            </Link>
            <button
              onClick={openCart}
              className="relative p-2 text-cocoa hover:text-berry transition-colors"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-berry text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-cocoa"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-border bg-frost"
          >
            <nav className="flex flex-col gap-1 px-4 py-3">
              <Link href="/" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-medium text-cocoa hover:text-berry">
                Home
              </Link>
              <Link href="/shop" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-medium text-cocoa hover:text-berry">
                Shop All
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/shop/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium text-cocoa hover:text-berry"
                >
                  {cat.name}
                </Link>
              ))}
              <Link href="/about" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-medium text-cocoa hover:text-berry">
                About
              </Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-medium text-cocoa hover:text-berry">
                Contact
              </Link>
              <div className="flex gap-4 pt-2 border-t border-border mt-2">
                <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-medium text-cocoa hover:text-berry">
                  Login
                </Link>
                <Link href="/auth/register" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-medium text-cocoa hover:text-berry">
                  Register
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
