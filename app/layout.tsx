import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import CookieBanner from "@/components/layout/CookieBanner";
import ToastProvider from "@/components/layout/Toast";
import { siteConfig } from "@/config/site";

const fraunces = localFont({
  src: "./fonts/fraunces.woff2",
  variable: "--font-fraunces",
  weight: "100 900",
  display: "swap",
});

const manrope = localFont({
  src: "./fonts/manrope.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "FrostingLab — Premium Baking & Cake Decorating Tools",
    template: "%s | FrostingLab",
  },
  description:
    "Premium baking and cake decorating tools for home bakers and professionals. Piping tools, cake turntables, molds, cookie cutters and more.",
  openGraph: {
    title: "FrostingLab — Premium Baking & Cake Decorating Tools",
    description:
      "Premium baking and cake decorating tools for home bakers and professionals.",
    type: "website",
    url: siteConfig.url,
    siteName: "FrostingLab",
  },
  twitter: {
    card: "summary_large_image",
    title: "FrostingLab — Premium Baking & Cake Decorating Tools",
    description:
      "Premium baking and cake decorating tools for home bakers and professionals.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-frost text-cocoa">
        <ToastProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <CookieBanner />
        </ToastProvider>
      </body>
    </html>
  );
}
