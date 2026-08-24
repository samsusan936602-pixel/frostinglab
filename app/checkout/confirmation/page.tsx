import Link from "next/link";
import { CheckCircle2, Package } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";
import PaymentIcons from "@/components/payment/PaymentIcons";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your order has been confirmed.",
};

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { orderId: rawOrderId } = await searchParams;
  const orderId = rawOrderId || "FL-PENDING";

  return (
    <div className="bg-frost min-h-screen flex items-center justify-center py-20">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-berry/10 rounded-full mb-6">
          <CheckCircle2 className="h-10 w-10 text-berry" />
        </div>
        <h1 className="text-display text-4xl font-bold text-cocoa mb-3">
          Thank You for Your Order!
        </h1>
        <p className="text-stone mb-2">
          Your order has been confirmed and will be processed shortly.
        </p>
        <p className="text-lg font-medium text-cocoa mb-8">
          Order Number: <span className="text-berry">{orderId}</span>
        </p>

        <div className="bg-vanilla rounded-2xl p-6 mb-8 text-left">
          <div className="flex items-center gap-3 mb-4">
            <Package className="h-5 w-5 text-berry" />
            <h2 className="text-display text-xl font-bold text-cocoa">What's Next?</h2>
          </div>
          <ul className="space-y-2 text-sm text-stone">
            <li>• You'll receive a confirmation email at your registered email address.</li>
            <li>• Orders are processed within {siteConfig.shipping.processingDays}.</li>
            <li>• Standard shipping takes {siteConfig.shipping.shippingDays}.</li>
            <li>• You'll get tracking information once your order ships.</li>
          </ul>
        </div>

        <div className="flex gap-3 justify-center">
          <Link href="/shop" className="btn-primary">Continue Shopping</Link>
          <Link href="/contact" className="btn-secondary">Contact Support</Link>
        </div>

        <div className="mt-8">
          <PaymentIcons className="justify-center" />
        </div>
      </div>
    </div>
  );
}
