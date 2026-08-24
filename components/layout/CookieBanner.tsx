"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 35 }}
          className="fixed bottom-0 left-0 right-0 z-[80] bg-cocoa text-frost p-4"
        >
          <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3 px-4">
            <p className="text-sm text-frost/80">
              We use cookies to improve your experience. Read our{" "}
              <Link href="/policies/cookie" className="underline text-butter hover:text-butter-dark">
                Cookie Policy
              </Link>
              .
            </p>
            <button
              onClick={() => setVisible(false)}
              className="btn-primary whitespace-nowrap"
            >
              Got it
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
