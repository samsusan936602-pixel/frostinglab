import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "FrostingLab cookie policy. Learn how we use cookies and tracking technologies.",
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-4xl font-bold text-cocoa">Cookie Policy</h1>
          <p className="text-stone mt-2">Last updated: January 1, 2025</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-stone">
          This Cookie Policy explains how {siteConfig.company.name} uses cookies and similar tracking technologies on our website.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">What Are Cookies?</h2>
        <p className="text-stone mt-2">
          Cookies are small text files stored on your device when you visit a website. They allow the website to remember your actions and preferences over time.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Types of Cookies We Use</h2>
        <div className="bg-vanilla rounded-xl p-4 my-4">
          <table className="w-full text-sm text-stone">
            <thead>
              <tr>
                <th className="text-left p-2 font-semibold">Cookie Type</th>
                <th className="text-left p-2 font-semibold">Purpose</th>
                <th className="text-left p-2 font-semibold">Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="p-2">Essential Cookies</td>
                <td className="p-2">Shopping cart, checkout, account login</td>
                <td className="p-2">Session</td>
              </tr>
              <tr className="border-t border-border">
                <td className="p-2">Preference Cookies</td>
                <td className="p-2">Remember your settings and preferences</td>
                <td className="p-2">1 year</td>
              </tr>
              <tr className="border-t border-border">
                <td className="p-2">Analytics Cookies</td>
                <td className="p-2">Understand how visitors use our site</td>
                <td className="p-2">2 years</td>
              </tr>
              <tr className="border-t border-border">
                <td className="p-2">Marketing Cookies</td>
                <td className="p-2">Show relevant ads on other platforms</td>
                <td className="p-2">90 days</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Third-Party Cookies</h2>
        <p className="text-stone mt-2">
          We use third-party services that may set cookies, including:
        </p>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Google Analytics — for website analytics</li>
          <li>Payment processors (PayPal, Stripe) — for secure checkout</li>
          <li>Facebook Pixel — for advertising (if enabled)</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Managing Cookies</h2>
        <p className="text-stone mt-2">
          You can control and manage cookies through your browser settings. Most browsers allow you to refuse cookies or alert you when cookies are being sent. Please note that some parts of our website may not function properly if you disable cookies.
        </p>
        <p className="text-stone mt-2">To manage cookies in your browser:</p>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Chrome: Settings &gt; Privacy and security &gt; Cookies</li>
          <li>Firefox: Options &gt; Privacy &amp; Security &gt; Cookies</li>
          <li>Safari: Preferences &gt; Privacy &gt; Cookies</li>
          <li>Edge: Settings &gt; Cookies and site permissions</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Changes to This Policy</h2>
        <p className="text-stone mt-2">
          We may update this Cookie Policy from time to time. Changes are effective immediately upon posting.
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
