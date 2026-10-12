import { siteConfig } from "@/config/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about FrostingLab products, shipping, and returns.",
};

export default function FAQPage() {
  const faqs = [
    {
      q: "How long does shipping take?",
      a: `Orders are processed within ${siteConfig.shipping.processingDays}. Standard shipping takes ${siteConfig.shipping.shippingDays} within the United States. Expedited and express options are available at checkout.`,
    },
    {
      q: "What is your return policy?",
      a: `We offer a ${siteConfig.returns.windowDays}-day return window from the date of delivery. Items must be unused and in their original packaging. See our Returns Policy for details.`,
    },
    {
      q: "Do you offer free shipping?",
      a: `Yes! Orders of $${siteConfig.shipping.freeThreshold} or more qualify for free standard shipping within the United States.`,
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept Visa, Mastercard, American Express, Discover, PayPal, Apple Pay, and Google Pay. All payments are processed securely.",
    },
    {
      q: "What is your warranty coverage?",
      a: `Electronic products are covered for ${siteConfig.warranty.electronics}, and non-electronic products for ${siteConfig.warranty.nonElectronics}. See our Warranty Policy for details.`,
    },
    {
      q: "Can I cancel my order?",
      a: "Orders can be cancelled if the request is made before the order has shipped. Contact us immediately at " + siteConfig.company.address + " to request a cancellation.",
    },
    {
      q: "Do you ship internationally?",
      a: "We currently ship to all 50 United States, Puerto Rico, and U.S. Territories. International shipping is not available at this time.",
    },
    {
      q: "How do I track my order?",
      a: "Once your order ships, you'll receive an email with a tracking number. You can track your package through the carrier's website.",
    },
  ];

  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-5xl font-bold text-cocoa">FAQ</h1>
          <p className="text-stone mt-2">Frequently asked questions</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="bg-vanilla rounded-xl p-4 group">
              <summary className="font-semibold text-cocoa cursor-pointer flex items-center justify-between">
                {faq.q}
                <span className="text-berry transition-transform group-open:rotate-180">▼</span>
              </summary>
              <p className="text-stone mt-3 text-sm leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-stone mb-4">Still have questions?</p>
          <Link href="/contact" className="btn-primary">Contact Us</Link>
        </div>
      </div>
    </div>
  );
}
