"use client";

import { useToastStore } from "@/lib/store";
import { AnimatePresence, motion } from "framer-motion";

export default function ToastProvider({ children }: { children: React.ReactNode }) {
  const { toasts, removeToast } = useToastStore();

  return (
    <>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className={`pointer-events-auto rounded-xl px-5 py-3 shadow-lg max-w-sm ${
                toast.type === "success"
                  ? "bg-berry text-white"
                  : toast.type === "error"
                  ? "bg-red-600 text-white"
                  : "bg-cocoa text-white"
              }`}
              onClick={() => removeToast(toast.id)}
            >
              <p className="text-sm font-medium">{toast.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
