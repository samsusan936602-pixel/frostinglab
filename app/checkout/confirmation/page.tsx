import Link from "next/link";
import { Package } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Status",
  description: "Review your order status and shopping cart.",
};

export default function ConfirmationPage() {
  return (
    <div className="bg-frost min-h-screen flex items-center justify-center py-20">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-berry/10 rounded-full mb-6">
          <Package className="h-10 w-10 text-berry" />
        </div>
        <h1 className="text-display text-4xl font-bold text-cocoa mb-3">
          Order Status
        </h1>
        <p className="text-stone mb-2">
          There is no confirmed order to display. Return to your cart to review your items.
        </p>
        <div className="mt-8 flex gap-3 justify-center">
          <Link href="/cart" className="btn-primary">View Cart</Link>
          <Link href="/shop" className="btn-secondary">Continue Shopping</Link>
          <Link href="/contact" className="btn-secondary">Contact Support</Link>
        </div>

      </div>
    </div>
  );
}
