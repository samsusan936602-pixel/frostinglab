import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "FrostingLab refund policy including processing times and refund methods.",
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-4xl font-bold text-cocoa">Refund Policy</h1>
          <p className="text-stone mt-2">Last updated: January 1, 2025</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-display text-2xl font-bold text-cocoa">Refund Process</h2>
        <p className="text-stone mt-2">
          Once we receive and inspect your returned item, we will notify you via email that your refund has been approved or denied. If approved, the refund will be processed and applied to your original method of payment within 3-5 business days.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Refund Timeline</h2>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Refund approval: 1-2 business days after item inspection</li>
          <li>Refund to original payment method: 3-5 business days</li>
          <li>Credit card refunds may take an additional 5-10 business days to appear on your statement</li>
          <li>PayPal refunds typically appear within 1-3 business days</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Partial Refunds</h2>
        <p className="text-stone mt-2">
          In certain cases, partial refunds may be issued:
        </p>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Items returned with missing parts or accessories</li>
          <li>Items returned in used or damaged condition (at our discretion)</li>
          <li>Items returned after the 7-day window (at our discretion)</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Order Cancellations</h2>
        <p className="text-stone mt-2">
          Orders can be cancelled free of charge if the request is made before the order has shipped. Once an order has shipped, it must be returned following our Returns Policy. To cancel an order, contact us immediately at {siteConfig.company.email}.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Late or Missing Refunds</h2>
        <p className="text-stone mt-2">
          If you have not received your refund:
        </p>
        <ol className="list-decimal pl-6 text-stone mt-2 space-y-1">
          <li>Check your bank account or credit card statement first.</li>
          <li>Contact your bank or credit card company — processing times vary.</li>
          <li>If you have done all of the above and still have not received your refund, contact us at {siteConfig.company.email}.</li>
        </ol>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Contact Us</h2>
        <p className="text-stone mt-2">
          {siteConfig.company.name}<br />
          {siteConfig.company.address}<br />
          Email: {siteConfig.company.email}
        </p>
      </div>
    </div>
  );
}
