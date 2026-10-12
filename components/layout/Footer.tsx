import Link from "next/link";
import { siteConfig, categories, policyLinks } from "@/config/site";
import PaymentIcons from "@/components/payment/PaymentIcons";

export default function Footer() {
  return (
    <footer className="bg-cocoa text-frost">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-display text-2xl font-bold text-frost mb-3">
              {siteConfig.name}
            </h3>
            <p className="text-sm text-frost/70 leading-relaxed mb-4">
              {siteConfig.description}
            </p>
            <p className="text-xs text-frost/50">
              Operated by {siteConfig.company.name}
              <br />
              {siteConfig.company.address}
              <br />
              Utah registration: {siteConfig.company.registrationNumber}
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-butter mb-4">
              Shop
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/shop" className="text-sm text-frost/70 hover:text-frost transition-colors">
                  All Products
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/shop/${cat.slug}`} className="text-sm text-frost/70 hover:text-frost transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-butter mb-4">
              Policies
            </h4>
            <ul className="space-y-2">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-frost/70 hover:text-frost transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-butter mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-frost/70 hover:text-frost transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-frost/70 hover:text-frost transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-frost/70 hover:text-frost transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="text-sm text-frost/70 hover:text-frost transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/auth/register" className="text-sm text-frost/70 hover:text-frost transition-colors">
                  Register
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Compliance Bar */}
        <div className="mt-12 pt-8 border-t border-frost/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-xs text-frost/50">
              <Link href="/policies/privacy" className="hover:text-frost transition-colors">
                Do Not Sell My Info
              </Link>
              <span>|</span>
              <Link href="/policies/prop65" className="hover:text-frost transition-colors">
                Prop 65 Warning
              </Link>
              <span>|</span>
              <Link href="/policies/cookie" className="hover:text-frost transition-colors">
                Cookie Policy
              </Link>
              <span>|</span>
              <Link href="/policies/accessibility" className="hover:text-frost transition-colors">
                Accessibility
              </Link>
            </div>
            <PaymentIcons className="scale-90" />
          </div>
          <p className="mt-4 text-center text-xs text-frost/40">
            &copy; {new Date().getFullYear()} {siteConfig.company.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
