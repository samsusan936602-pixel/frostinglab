"use client";

import { useState } from "react";
import Link from "next/link";
import { authLogin } from "@/lib/api";
import { useToastStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowRight } from "lucide-react";
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const addToast = useToastStore((s) => s.addToast);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await authLogin(email, password);
    setLoading(false);
    if (result.success) {
      addToast("Logged in successfully!");
      router.push("/");
    } else {
      addToast(result.error || "Login failed", "error");
    }
  };

  return (
    <div className="bg-frost min-h-screen flex items-center justify-center py-20">
      <div className="max-w-md w-full mx-auto px-4">
        <div className="text-center mb-8">
          <Link href="/" className="text-display text-3xl font-bold text-berry">
            FrostingLab
          </Link>
          <h1 className="text-display text-3xl font-bold text-cocoa mt-4 mb-2">Welcome Back</h1>
          <p className="text-stone">Log in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 bg-vanilla rounded-2xl p-6">
          <div>
            <label className="text-sm font-medium text-cocoa mb-1 block">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone" />
              <input
                type="email"
                className="input-field pl-10"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-cocoa mb-1 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone" />
              <input
                type="password"
                className="input-field pl-10"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-50">
            {loading ? "Logging in..." : "Log In"} <ArrowRight className="h-4 w-4" />
          </button>
          <p className="text-center text-sm text-stone">
            Don't have an account?{" "}
            <Link href="/auth/register" className="text-berry font-medium hover:text-berry-dark">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
