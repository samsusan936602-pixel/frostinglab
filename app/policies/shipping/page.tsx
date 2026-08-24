import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "FrostingLab shipping policy including processing times, shipping rates, and delivery estimates.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-4xl font-bold text-cocoa">Shipping Policy</h1>
          <p className="text-stone mt-2">Last updated: January 1, 2025</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 prose prose-stone">
        <h2 className="text-display text-2xl font-bold text-cocoa">Order Processing</h2>
        <p className="text-stone">
          All orders are processed within {siteConfig.shipping.processingDays} of receipt. Orders are not shipped or delivered on weekends or holidays. If we are experiencing a high volume of orders, shipments may be delayed by a few days. Please allow additional days in transit for your delivery.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Shipping Rates</h2>
        <p className="text-stone">
          We offer flat-rate shipping at {siteConfig.shipping.flatRate} for all orders under {siteConfig.shipping.freeThreshold} within the United States. Orders of {siteConfig.shipping.freeThreshold} or more qualify for FREE standard shipping.
        </p>
        <table className="w-full text-sm text-stone border border-border rounded-lg overflow-hidden my-4">
          <thead className="bg-vanilla">
            <tr>
              <th className="text-left p-3 font-semibold">Shipping Method</th>
              <th className="text-left p-3 font-semibold">Cost</th>
              <th className="text-left p-3 font-semibold">Estimated Delivery</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-border">
              <td className="p-3">Standard Shipping</td>
              <td className="p-3">$5.99 (FREE over $50)</td>
              <td className="p-3">3-7 business days</td>
            </tr>
            <tr className="border-t border-border">
              <td className="p-3">Expedited Shipping</td>
              <td className="p-3">$14.99</td>
              <td className="p-3">2-3 business days</td>
            </tr>
            <tr className="border-t border-border">
              <td className="p-3">Express Shipping</td>
              <td className="p-3">$29.99</td>
              <td className="p-3">1-2 business days</td>
            </tr>
          </tbody>
        </table>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Shipping Destinations</h2>
        <p className="text-stone">
          We currently ship to all 50 United States, Puerto Rico, and U.S. Territories. International shipping is not available at this time. We are working to expand our shipping capabilities to serve customers worldwide.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Shipment Tracking</h2>
        <p className="text-stone">
          Once your order has shipped, you will receive an email with a tracking number. You can track your package through the carrier's website. Please allow up to 24 hours for the tracking information to become available.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Damaged or Lost Packages</h2>
        <p className="text-stone">
          If your package arrives damaged or is lost in transit, please contact us at {siteConfig.company.email} within 7 days of the expected delivery date. We will work with the carrier to resolve the issue and ensure you receive your order.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Incorrect Address</h2>
        <p className="text-stone">
          Please ensure your shipping address is correct at checkout. We are not responsible for packages delivered to an incorrect address provided by the customer. If you need to update your address, please contact us immediately at {siteConfig.company.email}.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Contact Us</h2>
        <p className="text-stone">
          {siteConfig.company.name}<br />
          {siteConfig.company.address}<br />
          Email: {siteConfig.company.email}
        </p>
      </div>
    </div>
  );
}
