import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "FrostingLab privacy policy. We comply with CCPA and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-4xl font-bold text-cocoa">Privacy Policy</h1>
          <p className="text-stone mt-2">Last updated: January 1, 2025</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-stone">
          {siteConfig.company.name} ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website. We comply with the California Consumer Privacy Act (CCPA) and all applicable privacy laws.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Information We Collect</h2>
        <h3 className="font-semibold text-cocoa mt-4">Personal Information</h3>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Name, email address, phone number</li>
          <li>Shipping and billing address</li>
          <li>Payment information (processed securely by our payment partners)</li>
          <li>Order history and preferences</li>
          <li>Account credentials (email and password — passwords are hashed)</li>
        </ul>
        <h3 className="font-semibold text-cocoa mt-4">Non-Personal Information</h3>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>IP address and browser type</li>
          <li>Pages visited and time spent on our site</li>
          <li>Referring website and search terms</li>
          <li>Device and usage data</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">How We Use Your Information</h2>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>To process and fulfill your orders</li>
          <li>To communicate with you about your orders and account</li>
          <li>To provide customer support</li>
          <li>To send marketing emails (you can opt out at any time)</li>
          <li>To improve our website and services</li>
          <li>To detect and prevent fraud</li>
          <li>To comply with legal obligations</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">California Consumer Privacy Act (CCPA) Rights</h2>
        <p className="text-stone mt-2">
          If you are a California resident, you have the following rights under the CCPA:
        </p>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li><strong>Right to Know:</strong> You can request the categories and specific pieces of personal information we collect about you.</li>
          <li><strong>Right to Delete:</strong> You can request that we delete your personal information, subject to certain exceptions.</li>
          <li><strong>Right to Opt-Out:</strong> You can opt out of the sale of your personal information. We do not sell your personal information to third parties.</li>
          <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your privacy rights.</li>
        </ul>
        <p className="text-stone mt-4">
          To exercise any of these rights, please contact us at {siteConfig.company.email}.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Do Not Sell My Personal Information</h2>
        <p className="text-stone mt-2">
          We do not sell your personal information to third parties. If this changes, we will provide a clear "Do Not Sell My Info" link on our website and notify you of your right to opt out.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Cookies and Tracking Technologies</h2>
        <p className="text-stone mt-2">
          We use cookies and similar tracking technologies to enhance your browsing experience. See our <a href="/policies/cookie" className="text-berry underline">Cookie Policy</a> for details.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Third-Party Services</h2>
        <p className="text-stone mt-2">
          We use third-party services that may collect information: payment processors (Visa, Mastercard, PayPal, etc.), shipping carriers, analytics providers, and email service providers. These third parties have their own privacy policies governing how they use your information.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Data Security</h2>
        <p className="text-stone mt-2">
          We implement industry-standard security measures to protect your personal information, including SSL encryption for all data transmission, secure payment processing, and restricted access to personal data. However, no method of transmission over the Internet is 100% secure.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Children's Privacy</h2>
        <p className="text-stone mt-2">
          Our website is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child, please contact us.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Changes to This Policy</h2>
        <p className="text-stone mt-2">
          We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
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
