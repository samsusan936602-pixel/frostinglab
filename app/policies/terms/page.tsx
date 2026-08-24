import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "FrostingLab terms of service including arbitration, class action waiver, and Delaware law provisions.",
};

export default function TermsPage() {
  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-4xl font-bold text-cocoa">Terms of Service</h1>
          <p className="text-stone mt-2">Last updated: January 1, 2025</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-display text-2xl font-bold text-cocoa">Acceptance of Terms</h2>
        <p className="text-stone mt-2">
          By accessing or using the {siteConfig.company.name} website, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Use of the Website</h2>
        <p className="text-stone mt-2">You agree to:</p>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Use the website only for lawful purposes</li>
          <li>Not attempt to disrupt or compromise the website's security</li>
          <li>Not use automated systems to access the website in a manner that sends more requests than a human can reasonably produce</li>
          <li>Not reproduce, duplicate, or resell any content without permission</li>
          <li>Provide accurate and complete information when creating an account or placing an order</li>
        </ul>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Products and Pricing</h2>
        <p className="text-stone mt-2">
          All products are subject to availability. We reserve the right to modify or discontinue any product without notice. Prices are subject to change without notice. We are not responsible for typographical errors in pricing or product descriptions.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Orders and Payment</h2>
        <p className="text-stone mt-2">
          By placing an order, you authorize us to charge your payment method for the total amount of the order, including shipping and applicable taxes. We reserve the right to refuse or cancel any order at our discretion.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Intellectual Property</h2>
        <p className="text-stone mt-2">
          All content on this website, including text, graphics, logos, and images, is the property of {siteConfig.company.name} or its licensors and is protected by copyright, trademark, and other intellectual property laws.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Limitation of Liability</h2>
        <p className="text-stone mt-2">
          To the maximum extent permitted by law, {siteConfig.company.name} and its affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation:
        </p>
        <ul className="list-disc pl-6 text-stone mt-2 space-y-1">
          <li>Loss of profits, data, or use</li>
          <li>Business interruption</li>
          <li>Damages from your use of or inability to use our products or website</li>
          <li>Damages from unauthorized access to or alteration of your data</li>
        </ul>
        <p className="text-stone mt-2">
          Our total liability for any claim arising from or related to these Terms or your use of the website shall not exceed the amount you paid to us in the preceding twelve (12) months, or $100.00, whichever is greater.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Indemnification</h2>
        <p className="text-stone mt-2">
          You agree to indemnify and hold harmless {siteConfig.company.name}, its officers, directors, employees, and agents from any claims, damages, losses, or expenses (including reasonable attorney's fees) arising from your use of the website or your violation of these Terms.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Dispute Resolution — Arbitration</h2>
        <p className="text-stone mt-2">
          <strong>Binding Arbitration:</strong> Any dispute, claim, or controversy arising out of or relating to these Terms or your use of the website shall be resolved by binding arbitration administered by JAMS (Judicial Arbitration and Mediation Services, Inc.) in accordance with its then-current rules. The arbitration shall be held in Wilmington, Delaware. The arbitrator's decision shall be final and binding, and judgment may be entered on it in any court of competent jurisdiction.
        </p>
        <p className="text-stone mt-2">
          <strong>Class Action Waiver:</strong> You and {siteConfig.company.name} agree that each party may bring claims against the other only in an individual capacity and not as a plaintiff or class member in any purported class, collective, or representative proceeding. All claims must be brought in the party's individual capacity.
        </p>
        <p className="text-stone mt-2">
          <strong>Opt-Out Right:</strong> You have the right to opt out of arbitration by sending written notice to {siteConfig.company.email} within 30 days of your first use of the website.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Governing Law</h2>
        <p className="text-stone mt-2">
          These Terms shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to its conflict of law provisions. Any disputes not subject to arbitration shall be resolved in the state or federal courts located in Delaware.
        </p>

        <h2 className="text-display text-2xl font-bold text-cocoa mt-8">Changes to These Terms</h2>
        <p className="text-stone mt-2">
          We reserve the right to modify these Terms at any time. Changes are effective immediately upon posting. Your continued use of the website constitutes acceptance of the updated Terms.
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
