"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { heroImages } from "@/lib/data";
import { Dumbbell, Shield, Star, Lock, Eye, EyeOff, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setIsLoading(true);

    // Fake authentication delay
    setTimeout(() => {
      // Create mock user
      const mockUser = {
        email: email,
        role: "admin",
      };

      // Save to localStorage so refresh still "logged in"
      localStorage.setItem("user", JSON.stringify(mockUser));

      // Redirect user
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left - Image Side */}
      <div className="relative hidden lg:block overflow-hidden">
        <Image
          src={heroImages.login}
          alt="Premium gym interior"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-navy/40" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between h-full p-10">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Dumbbell className="h-6 w-6 text-accent" />
            <span className="font-heading text-white text-lg font-bold tracking-wider">
              IRONEDGE
            </span>
          </Link>

          {/* Hero Text */}
          <div className="mb-20">
            <div className="inline-flex items-center bg-accent/20 backdrop-blur-md rounded px-3 py-1.5 mb-6 border border-accent/20">
              <span className="text-accent text-[11px] font-bold tracking-widest uppercase">
                The Kinetic Standard
              </span>
            </div>
            <h1 className="font-heading text-5xl xl:text-6xl font-bold text-white uppercase leading-[0.95] drop-shadow-lg">
              PEAK
              <br />
              <span className="text-accent">PERFORM</span>
              <span className="text-white">ANCE</span>
              <br />
              <span className="text-accent">STARTS</span>
              <br />
              HERE
            </h1>
            <p className="text-white/50 text-sm mt-6 max-w-sm leading-relaxed">
              Join the elite tier of high-intensity training. Your digital
              magazine of strength, recovery, and discipline begins with a
              single login.
            </p>
          </div>

          {/* Bottom */}
          <p className="text-white/30 text-xs tracking-wider">
            © 2024 IRONEDGE GYM. THE KINETIC STANDARD.
          </p>
        </div>
      </div>

      {/* Right - Form Side */}
      <div className="flex flex-col bg-white">
        {/* Top bar */}
        <div className="flex items-center justify-between p-6 lg:p-10">
          <Link href="/" className="flex items-center gap-2 lg:hidden">
            <Dumbbell className="h-5 w-5 text-accent" />
            <span className="font-heading text-navy text-lg font-bold tracking-wider">
              IRONEDGE
            </span>
          </Link>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm text-gray-400">New here?</span>
            <Link
              href="/membership"
              className="text-sm font-bold text-accent hover:text-accent-dark uppercase tracking-wider transition-colors"
            >
              CREATE ACCOUNT
            </Link>
          </div>
        </div>

        {/* Form Container */}
        <div className="flex-1 flex items-center justify-center px-6 lg:px-16">
          <div className="w-full max-w-md">
            <h2 className="font-heading text-3xl font-bold text-navy">
              Welcome Back
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              Enter your credentials to access your dashboard.
            </p>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              <Button
                type="button"
                variant="outline"
                className="h-12 font-heading text-sm tracking-wider border-gray-200 hover:border-navy hover:shadow-md transition-all duration-300"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 mr-2">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                GOOGLE
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-12 font-heading text-sm tracking-wider bg-navy text-white border-navy hover:bg-navy-light hover:shadow-md transition-all duration-300"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 mr-2 fill-current">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                APPLE
              </Button>
            </div>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-4 text-gray-400 tracking-widest">
                  Or continue with email
                </span>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-500 text-sm font-medium border border-red-100 rounded-lg">
                {error}
              </div>
            )}

            {/* Email Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-[11px] font-bold text-navy tracking-widest uppercase block mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-gray-50 border-gray-200 focus:border-accent focus:ring-accent rounded-lg transition-all"
                  disabled={isLoading}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[11px] font-bold text-navy tracking-widest uppercase">
                    Password
                  </label>
                  <button type="button" className="text-[11px] font-bold text-accent tracking-widest uppercase hover:text-accent-dark transition-colors">
                    FORGOT?
                  </button>
                </div>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 bg-gray-50 border-gray-200 focus:border-accent focus:ring-accent rounded-lg pr-10 transition-all"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-navy transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-12 bg-gradient-to-r from-accent to-accent-light hover:from-accent-dark hover:to-accent text-white font-heading tracking-widest text-sm rounded-lg mt-2 shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    SIGNING IN...
                  </>
                ) : (
                  "SIGN INTO IRONEDGE"
                )}
              </Button>
            </form>

            {/* Trust badges */}
            <div className="flex justify-center gap-8 mt-10">
              {[
                { icon: <Shield className="h-5 w-5" />, label: "Secure" },
                { icon: <Star className="h-5 w-5" />, label: "Premium" },
                { icon: <Lock className="h-5 w-5" />, label: "Privacy" },
              ].map((badge) => (
                <div key={badge.label} className="flex flex-col items-center gap-1.5">
                  <div className="text-gray-300">{badge.icon}</div>
                  <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="hidden lg:flex items-center justify-end gap-6 p-6 lg:p-10">
          <Link href="#" className="text-xs text-gray-400 hover:text-navy uppercase tracking-widest transition-colors">
            Privacy
          </Link>
          <Link href="#" className="text-xs text-gray-400 hover:text-navy uppercase tracking-widest transition-colors">
            Terms
          </Link>
        </div>
      </div>
    </div>
  );
}
