import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Returns Policy",
  description: "FrostingLab returns policy. 7-day return window for eligible items.",
};

export default function ReturnsPolicyPage() {
  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-4xl font-bold text-cocoa">Returns Policy</h1>
          <p className="text-stone mt-2">Last updated: January 1, 2025</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-berry/5 border border-berry/20 rounded-xl p-4 mb-8">
          <p className="text-sm font-semibold text-berry">
            7-Day Return Window: You have 7 days from the date of delivery to initiate a return.
          </p>
        </div>

        <h2 className="text-display text-2xl font-bold text-cocoa">Return Eligibility</h2>
        <p className="text-stone mt-2">
          We accept returns within {siteConfig.returns.windowDays} days of delivery for items that meet the following conditions:
        </p>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Item is unused, unwashed, and in its original packaging</li>
          <li>Item is in the same condition as received</li>
          <li>All accessories and included components are returned</li>
          <li>Proof of purchase (order number or receipt) is provided</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Non-Returnable Items</h2>
        <p className="text-stone mt-2">The following items are not eligible for return:</p>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Items that have been used, washed, or show signs of wear</li>
          <li>Items missing original packaging or accessories</li>
          <li>Clearance or final sale items</li>
          <li>Gift cards</li>
          <li>Custom or personalized items</li>
          <li>Items returned after the 7-day return window</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">How to Initiate a Return</h2>
        <ol className="list-decimal pl-6 text-stone mt-2 space-y-2">
          <li>Contact us at {siteConfig.company.email} within 7 days of delivery with your order number.</li>
          <li>We will review your request and send a Return Authorization (RA) number if approved.</li>
          <li>Pack the item securely in its original packaging with the RA number clearly marked on the outside.</li>
          <li>Ship the package to: {siteConfig.company.name}, {siteConfig.company.address}.</li>
          <li>Once we receive and inspect the returned item, a refund will be processed.</li>
        </ol>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Return Shipping Costs</h2>
        <p className="text-stone mt-2">
          Customers are responsible for return shipping costs unless the item was damaged, defective, or incorrectly shipped. We recommend using a trackable shipping method for your return.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Damaged or Defective Items</h2>
        <p className="text-stone mt-2">
          If you receive a damaged or defective item, please contact us within 7 days of delivery with photos of the damage. We will arrange a replacement or refund at no additional cost to you.
        </p>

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
