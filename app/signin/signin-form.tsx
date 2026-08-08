"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar1 } from "@/components/ui/navbar-1";
import { Footer } from "@/components/ui/footer-section";
import { FooterRevealWrapper } from "@/components/ui/footer-reveal-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Lock, Mail, Sparkles, User } from "lucide-react";
import { validateEmail } from "@/lib/email-validation";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
      <path fill="#4285F4" d="M23.52 12.27c0-.82-.07-1.42-.22-2.05H12v3.72h6.6c-.13 1.1-.86 2.76-2.47 3.87l-.02.15 3.59 2.78.25.02c2.28-2.1 3.57-5.18 3.57-8.49" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.78-2.93c-1.02.7-2.4 1.19-4.16 1.19-3.18 0-5.88-2.1-6.84-5l-.14.01-3.72 2.88-.05.14C3.24 21.3 7.28 24 12 24" />
      <path fill="#FBBC05" d="M5.16 14.36A7.4 7.4 0 0 1 4.75 12c0-.82.14-1.62.4-2.36l-.01-.16-3.77-2.93-.12.06A12 12 0 0 0 0 12c0 1.94.47 3.77 1.25 5.39l3.91-3.03" />
      <path fill="#EA4335" d="M12 4.75c2.26 0 3.78.97 4.65 1.79l3.39-3.31C17.94 1.19 15.24 0 12 0 7.28 0 3.24 2.7 1.25 6.61l3.9 3.03c.97-2.9 3.67-4.9 6.85-4.9" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#1877F2" aria-hidden>
      <path d="M24 12.07C24 5.68 18.63.5 12 .5S0 5.68 0 12.07c0 5.77 4.39 10.56 10.13 11.43v-8.09H7.08v-3.34h3.05V9.41c0-3 1.8-4.67 4.55-4.67 1.32 0 2.7.23 2.7.23v2.95h-1.52c-1.5 0-1.97.92-1.97 1.87v2.24h3.36l-.54 3.34h-2.82v8.09C19.61 22.63 24 17.84 24 12.07" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#181717" aria-hidden>
      <path d="M12 .5C5.65.5.5 5.66.5 12.03c0 5.1 3.29 9.42 7.86 10.95.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.77.12 3.06.74.8 1.19 1.83 1.19 3.09 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.07.78 2.17 0 1.57-.01 2.83-.01 3.22 0 .3.2.67.79.55A10.53 10.53 0 0 0 23.5 12.03C23.5 5.66 18.35.5 12 .5" />
    </svg>
  );
}

const allProviderButtons = [
  { id: "google", label: "Continue with Google", icon: <GoogleIcon /> },
  { id: "facebook", label: "Continue with Facebook", icon: <FacebookIcon /> },
  { id: "github", label: "Continue with GitHub", icon: <GitHubIcon /> },
];

export function SignInForm({ enabledProviders }: { enabledProviders: string[] }) {
  const router = useRouter();
  const [callbackUrl, setCallbackUrl] = useState("/");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setCallbackUrl(params.get("callbackUrl") || "/");
  }, []);

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<string | null>(null);

  const providerButtons = allProviderButtons.filter((p) => enabledProviders.includes(p.id));

  const handleOAuth = async (providerId: string) => {
    setOauthLoading(providerId);
    setError(null);
    try {
      await signIn(providerId, { callbackUrl });
    } catch {
      setError("Something went wrong starting that sign-in. Please try again.");
      setOauthLoading(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === "signup") {
      const emailCheck = validateEmail(email);
      if (!emailCheck.valid) {
        setError(emailCheck.reason ?? "Enter a valid email address.");
        return;
      }
    }

    setLoading(true);

    try {
      if (mode === "signup") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Could not create your account.");
          setLoading(false);
          return;
        }
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Incorrect email or password.");
        setLoading(false);
        return;
      }

      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-svh flex-col bg-[#F8FAFC]">
      <FooterRevealWrapper>
        <Navbar1 />

        <section className="flex-1 flex items-center justify-center px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md bg-white rounded-2xl border border-gray-100 shadow-xl p-8"
          >
            <div className="flex flex-col items-center text-center mb-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600 mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                {mode === "signin" ? "Welcome back" : "Create your account"}
              </div>
              <h1 className="text-2xl font-bold text-gray-900">
                {mode === "signin" ? "Sign in to ExResum" : "Sign up for ExResum"}
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {mode === "signin"
                  ? "Sign in to download and manage your resumes."
                  : "Create a free account to build and download your resume."}
              </p>
            </div>

            {/* Social sign-in */}
            {providerButtons.length > 0 && (
              <>
                <div className="flex flex-col gap-2.5 mb-6">
                  {providerButtons.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleOAuth(p.id)}
                      disabled={oauthLoading !== null}
                      className="flex items-center justify-center gap-2.5 w-full py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-60"
                    >
                      {oauthLoading === p.id ? <Loader2 className="h-4 w-4 animate-spin" /> : p.icon}
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px flex-1 bg-gray-200" />
                  <span className="text-xs text-gray-400 uppercase tracking-wide">or</span>
                  <div className="h-px flex-1 bg-gray-200" />
                </div>
              </>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {mode === "signup" && (
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="you@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    required
                    minLength={6}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2 mt-1"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {mode === "signin" ? "Sign In" : "Create Account"}
              </Button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              {mode === "signin" ? "Don't have an account? " : "Already have an account? "}
              <button
                type="button"
                onClick={() => {
                  setMode(mode === "signin" ? "signup" : "signin");
                  setError(null);
                }}
                className="text-blue-600 font-semibold hover:underline"
              >
                {mode === "signin" ? "Sign up" : "Sign in"}
              </button>
            </p>

            <p className="text-center text-xs text-gray-400 mt-4">
              <Link href="/" className="hover:underline">
                Back to home
              </Link>
            </p>
          </motion.div>
        </section>
      </FooterRevealWrapper>

      <Footer />
    </div>
  );
}
