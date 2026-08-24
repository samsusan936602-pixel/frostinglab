import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Warranty Policy",
  description: "FrostingLab warranty policy. Electronics covered for 1 year, non-electronics for 90 days.",
};

export default function WarrantyPolicyPage() {
  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-4xl font-bold text-cocoa">Warranty Policy</h1>
          <p className="text-stone mt-2">Last updated: January 1, 2025</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-stone">
          {siteConfig.company.name} stands behind the quality of our products. This Warranty Policy outlines the coverage provided for products purchased through our website.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Warranty Coverage</h2>
        <div className="bg-vanilla rounded-xl p-4 my-4">
          <table className="w-full text-sm text-stone">
            <thead>
              <tr>
                <th className="text-left p-2 font-semibold">Product Type</th>
                <th className="text-left p-2 font-semibold">Warranty Period</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="p-2">Electronic Products (e.g., digital scales, thermometers, electric mixers)</td>
                <td className="p-2 font-semibold text-berry">1 Year</td>
              </tr>
              <tr className="border-t border-border">
                <td className="p-2">Non-Electronic Products (e.g., molds, cutters, spatulas, turntables)</td>
                <td className="p-2 font-semibold text-berry">90 Days</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">What This Warranty Covers</h2>
        <p className="text-stone mt-2">This warranty covers defects in materials and workmanship under normal use, including:</p>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Manufacturing defects</li>
          <li>Material defects</li>
          <li>Structural failure under normal use</li>
          <li> malfunctioning electronic components</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">What This Warranty Does Not Cover</h2>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Damage from misuse, abuse, or improper care</li>
          <li>Damage from normal wear and tear</li>
          <li>Damage from commercial use beyond intended scope</li>
          <li>Cosmetic damage not affecting functionality</li>
          <li>Damage from unauthorized modifications or repairs</li>
          <li>Products purchased from unauthorized sellers</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">How to File a Warranty Claim</h2>
        <ol className="list-decimal pl-6 text-stone mt-2 space-y-2">
          <li>Contact us at {siteConfig.company.email} with your order number and a description of the defect.</li>
          <li>Provide photos or videos showing the defect.</li>
          <li>If approved, we will provide a return shipping label.</li>
          <li>Once we receive and verify the defective item, we will send a replacement or issue a refund.</li>
        </ol>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Remedy</h2>
        <p className="text-stone mt-2">
          At our discretion, we will either repair, replace, or refund the purchase price of any defective product covered under this warranty. If the exact product is no longer available, we will offer a comparable replacement.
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
