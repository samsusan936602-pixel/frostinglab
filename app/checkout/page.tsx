"use client";

import { useState } from "react";
import { useCartStore, useToastStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { createCheckoutSession } from "@/lib/api";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PaymentIcons from "@/components/payment/PaymentIcons";

export default function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCartStore();
  const router = useRouter();
  const addToast = useToastStore((s) => s.addToast);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [contact, setContact] = useState({ email: "", phone: "" });
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
  });

  const total = cartTotal();
  const freeShippingMet = total >= siteConfig.shipping.freeThreshold;
  const shipping = freeShippingMet ? 0 : siteConfig.shipping.flatRate;
  const tax = total * 0.08;
  const grandTotal = total + shipping + tax;

  const handlePlaceOrder = async () => {
    setLoading(true);
    const result = await createCheckoutSession(items);
    setLoading(false);
    if (result.success && result.orderId) {
      clearCart();
      router.push(`/checkout/confirmation?orderId=${result.orderId}`);
    } else {
      addToast(result.error || "Unable to place your order. Please try again later.", "error");
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-frost min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-display text-3xl font-bold text-cocoa mb-3">Your cart is empty</h1>
          <Link href="/shop" className="btn-primary">Browse Products</Link>
        </div>
      </div>
    );
  }

  const steps = [
    { num: 1, label: "Contact" },
    { num: 2, label: "Shipping" },
    { num: 3, label: "Review" },
  ];

  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-4xl font-bold text-cocoa mb-6">Checkout</h1>
          {/* Steps */}
          <div className="flex items-center gap-2 mb-4">
            {steps.map((s, i) => (
              <div key={s.num} className="flex items-center gap-2">
                <div
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${
                    step >= s.num ? "bg-berry text-white" : "bg-frost text-stone"
                  }`}
                >
                  {step > s.num ? <Check className="h-4 w-4" /> : <span>{s.num}</span>}
                  {s.label}
                </div>
                {i < steps.length - 1 && <ChevronRight className="h-4 w-4 text-stone" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h2 className="text-display text-2xl font-bold text-cocoa mb-4">Contact Information</h2>
                  <div>
                    <label className="text-sm font-medium text-cocoa mb-1 block">Email Address</label>
                    <input type="email" className="input-field" placeholder="you@example.com" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} required />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-cocoa mb-1 block">Phone Number</label>
                    <input type="tel" className="input-field" placeholder="(555) 123-4567" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!contact.email}
                    className="btn-primary mt-4 disabled:opacity-50"
                  >
                    Continue to Shipping <ChevronRight className="h-4 w-4" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h2 className="text-display text-2xl font-bold text-cocoa mb-4">Shipping Address</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-cocoa mb-1 block">First Name</label>
                      <input className="input-field" value={address.firstName} onChange={(e) => setAddress({ ...address, firstName: e.target.value })} required />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-cocoa mb-1 block">Last Name</label>
                      <input className="input-field" value={address.lastName} onChange={(e) => setAddress({ ...address, lastName: e.target.value })} required />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-cocoa mb-1 block">Address Line 1</label>
                    <input className="input-field" value={address.address1} onChange={(e) => setAddress({ ...address, address1: e.target.value })} required />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-cocoa mb-1 block">Address Line 2 (Optional)</label>
                    <input className="input-field" value={address.address2} onChange={(e) => setAddress({ ...address, address2: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-cocoa mb-1 block">City</label>
                      <input className="input-field" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} required />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-cocoa mb-1 block">State</label>
                      <input className="input-field" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} required />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-cocoa mb-1 block">ZIP Code</label>
                      <input className="input-field" value={address.zip} onChange={(e) => setAddress({ ...address, zip: e.target.value })} required />
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button onClick={() => setStep(1)} className="btn-secondary">Back</button>
                    <button
                      onClick={() => setStep(3)}
                      disabled={!address.firstName || !address.lastName || !address.address1 || !address.city || !address.state || !address.zip}
                      className="btn-primary disabled:opacity-50"
                    >
                      Review Order <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-display text-2xl font-bold text-cocoa mb-4">Review Your Order</h2>
                  <div className="space-y-3 mb-6">
                    <div className="bg-vanilla rounded-lg p-4">
                      <p className="text-sm font-semibold text-cocoa mb-1">Contact</p>
                      <p className="text-sm text-stone">{contact.email} {contact.phone && `• ${contact.phone}`}</p>
                    </div>
                    <div className="bg-vanilla rounded-lg p-4">
                      <p className="text-sm font-semibold text-cocoa mb-1">Ship To</p>
                      <p className="text-sm text-stone">
                        {address.firstName} {address.lastName}<br />
                        {address.address1}{address.address2 && `, ${address.address2}`}<br />
                        {address.city}, {address.state} {address.zip}<br />
                        {address.country}
                      </p>
                    </div>
                    <div className="bg-vanilla rounded-lg p-4">
                      <p className="text-sm font-semibold text-cocoa mb-2">Items</p>
                      {items.map((item) => {
                        const v = item.product.variants.find((v) => v.id === item.variantId);
                        return (
                          <div key={item.variantId} className="flex justify-between text-sm text-stone py-1">
                            <span>{item.product.title} ({v?.title}) × {item.quantity}</span>
                            <span>{formatPrice((v?.price ?? item.product.price) * item.quantity)}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="bg-vanilla rounded-lg p-4">
                      <p className="text-sm font-semibold text-cocoa mb-2">Payment Method</p>
                      <PaymentIcons />
                      <p className="text-xs text-stone mt-2">Secure payment processed at checkout.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep(2)} className="btn-secondary">Back</button>
                    <button onClick={handlePlaceOrder} disabled={loading} className="btn-primary disabled:opacity-50">
                      {loading ? "Processing..." : `Place Order — ${formatPrice(grandTotal)}`}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-vanilla rounded-2xl p-6 sticky top-20">
              <h2 className="text-display text-xl font-bold text-cocoa mb-4">Summary</h2>
              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {items.map((item) => {
                  const v = item.product.variants.find((v) => v.id === item.variantId);
                  return (
                    <div key={item.variantId} className="flex justify-between text-sm">
                      <span className="text-stone truncate flex-1 mr-2">{item.product.title} × {item.quantity}</span>
                      <span className="font-medium text-cocoa whitespace-nowrap">{formatPrice((v?.price ?? item.product.price) * item.quantity)}</span>
                    </div>
                  );
                })}
              </div>
              <div className="border-t border-border pt-3 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-stone">Subtotal</span><span className="text-cocoa">{formatPrice(total)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-stone">Shipping</span><span className="text-cocoa">{shipping === 0 ? "FREE" : formatPrice(shipping)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-stone">Tax (est.)</span><span className="text-cocoa">{formatPrice(tax)}</span></div>
              </div>
              <div className="border-t border-border pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-cocoa">Total</span>
                  <span className="text-2xl font-bold text-cocoa">{formatPrice(grandTotal)}</span>
                </div>
              </div>
              <PaymentIcons className="mt-4 justify-center" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
