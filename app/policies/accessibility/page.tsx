import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "FrostingLab accessibility statement. We are committed to WCAG 2.1 AA compliance.",
};

export default function AccessibilityPage() {
  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-4xl font-bold text-cocoa">Accessibility Statement</h1>
          <p className="text-stone mt-2">Last updated: January 1, 2025</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-stone">
          {siteConfig.company.name} is committed to making our website accessible to everyone, including people with disabilities. We strive to ensure that our website meets or exceeds the requirements of the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Our Commitment</h2>
        <p className="text-stone mt-2">
          We are continuously working to improve the accessibility of our website by:
        </p>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Ensuring all images have descriptive alt text</li>
          <li>Providing sufficient color contrast between text and background</li>
          <li>Maintaining a logical and consistent navigation structure</li>
          <li>Ensuring all interactive elements are keyboard accessible</li>
          <li>Using semantic HTML to support screen readers</li>
          <li>Providing clear and descriptive page titles and headings</li>
          <li>Ensuring forms have proper labels and error messages</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Conformance Status</h2>
        <p className="text-stone mt-2">
          We aim to conform to WCAG 2.1 Level AA. We regularly audit our website using automated tools and manual testing to identify and address accessibility issues. While we strive for full conformance, some content may not yet fully meet all accessibility standards.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Third-Party Content</h2>
        <p className="text-stone mt-2">
          Our website may include content from third parties (e.g., product images, payment widgets). While we encourage third parties to provide accessible content, we cannot guarantee the accessibility of all third-party content.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Feedback and Assistance</h2>
        <p className="text-stone mt-2">
          If you encounter any accessibility barriers on our website or have suggestions for improvement, please contact us at {siteConfig.company.email}. We take your feedback seriously and will make every reasonable effort to address accessibility issues promptly.
        </p>
        <p className="text-stone mt-2">
          If you need assistance placing an order or accessing any part of our website, our customer support team is available to help. Please contact us and we will provide assistance in an alternative format where possible.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Changes to This Statement</h2>
        <p className="text-stone mt-2">
          We may update this Accessibility Statement from time to time to reflect changes in our accessibility efforts or applicable standards.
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
