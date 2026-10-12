"use client";

import { useState } from "react";
import { contactSupport } from "@/lib/api";
import { useToastStore } from "@/lib/store";
import { siteConfig } from "@/config/site";
import { Building2, MapPin, UserRound, Send } from "lucide-react";
export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const addToast = useToastStore((s) => s.addToast);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await contactSupport(name, email, message);
    setLoading(false);
    if (result.success) {
      addToast("Message sent! We'll get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
    } else {
      addToast(result.error || "Failed to send message. Please try again.", "error");
    }
  };

  return (
    <div className="bg-frost min-h-screen">
      <div className="bg-vanilla py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-display text-5xl font-bold text-cocoa">Contact Us</h1>
          <p className="text-stone mt-2">We're here to help. Reach out with any questions or concerns.</p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Info */}
          <div>
            <h2 className="text-display text-2xl font-bold text-cocoa mb-6">Get in Touch</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-berry/10 rounded-lg flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-berry" />
                </div>
                <div>
                  <p className="font-semibold text-cocoa">Company</p>
                  <p className="text-sm text-stone">{siteConfig.company.name}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-berry/10 rounded-lg flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-berry" />
                </div>
                <div>
                  <p className="font-semibold text-cocoa">Address</p>
                  <p className="text-sm text-stone">{siteConfig.company.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-berry/10 rounded-lg flex items-center justify-center">
                  <UserRound className="h-5 w-5 text-berry" />
                </div>
                <div>
                  <p className="font-semibold text-cocoa">Company Contact</p>
                  <p className="text-sm text-stone">{siteConfig.company.contactPerson} ({siteConfig.company.designation})</p>
                </div>
              </div>
            </div>
            <dl className="mt-6 space-y-3 text-sm text-stone">
              <div><dt className="font-semibold text-cocoa">Utah registration number</dt><dd>{siteConfig.company.registrationNumber}</dd></div>
              <div><dt className="font-semibold text-cocoa">Federal EIN</dt><dd>{siteConfig.company.ein}</dd></div>
            </dl>
          </div>

          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-4 bg-vanilla rounded-2xl p-6">
              <div>
                <label className="text-sm font-medium text-cocoa mb-1 block">Name</label>
                <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div>
                <label className="text-sm font-medium text-cocoa mb-1 block">Email</label>
                <input type="email" className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div>
                <label className="text-sm font-medium text-cocoa mb-1 block">Message</label>
                <textarea className="input-field min-h-[120px] resize-y" value={message} onChange={(e) => setMessage(e.target.value)} required />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-50">
                {loading ? "Sending..." : "Send Message"} <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
