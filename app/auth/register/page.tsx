"use client";

import { useState } from "react";
import Link from "next/link";
import { authRegister } from "@/lib/api";
import { useToastStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, ArrowRight, Eye, EyeOff } from "lucide-react";
export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const addToast = useToastStore((s) => s.addToast);
  const router = useRouter();

  const validate = () => {
    const e: { password?: string; confirm?: string } = {};
    if (password.length < 8) e.password = "Password must be at least 8 characters";
    if (password !== confirmPassword) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const result = await authRegister(name, email, password);
    setLoading(false);
    if (result.success) {
      addToast("Account created successfully!");
      router.push("/");
    } else {
      addToast(result.error || "Registration failed", "error");
    }
  };

  return (
    <div className="bg-frost min-h-screen flex items-center justify-center py-20">
      <div className="max-w-md w-full mx-auto px-4">
        <div className="text-center mb-8">
          <Link href="/" className="text-display text-3xl font-bold text-berry">
            FrostingLab
          </Link>
          <h1 className="text-display text-3xl font-bold text-cocoa mt-4 mb-2">Create Account</h1>
          <p className="text-stone">Join the FrostingLab community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 bg-vanilla rounded-2xl p-6">
          <div>
            <label className="text-sm font-medium text-cocoa mb-1 block">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone" />
              <input className="input-field pl-10" placeholder="Jane Doe" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-cocoa mb-1 block">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone" />
              <input type="email" className="input-field pl-10" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-cocoa mb-1 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone" />
              <input
                type={showPassword ? "text" : "password"}
                className="input-field pl-10 pr-10"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-cocoa mb-1 block">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone" />
              <input
                type={showPassword ? "text" : "password"}
                className="input-field pl-10"
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            {errors.confirm && <p className="text-xs text-red-500 mt-1">{errors.confirm}</p>}
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-50">
            {loading ? "Creating account..." : "Create Account"} <ArrowRight className="h-4 w-4" />
          </button>
          <p className="text-center text-sm text-stone">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-berry font-medium hover:text-berry-dark">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
