"use client";

import { useState } from "react";
import { subscribeNewsletter } from "@/lib/api";
import { useToastStore } from "@/lib/store";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const addToast = useToastStore((s) => s.addToast);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const result = await subscribeNewsletter(email);
    setLoading(false);
    if (result.success) {
      addToast("Thanks for subscribing!");
      setEmail("");
    } else {
      addToast(result.error || "Unable to subscribe. Please try again later.", "error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <input
        type="email"
        aria-label="Email address for newsletter"
        placeholder="Enter your email"
        className="input-field flex-1"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <button type="submit" disabled={loading} className="btn-primary justify-center disabled:opacity-50">
        {loading ? "Subscribing..." : "Subscribe"}
      </button>
    </form>
  );
}
