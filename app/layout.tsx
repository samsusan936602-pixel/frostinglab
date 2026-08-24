import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";
import CookieBanner from "@/components/layout/CookieBanner";
import ToastProvider from "@/components/layout/Toast";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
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
    url: "https://frostinglab.com",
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
