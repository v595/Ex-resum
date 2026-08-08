"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { proPricing, type Billing } from "@/lib/pricing";

function CreditCardLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 20" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.5" y="0.5" width="31" height="19" rx="3" fill="#1A1F71" stroke="#1A1F71" />
      <text x="16" y="14" textAnchor="middle" fontSize="8" fontWeight="700" fontStyle="italic" fill="#fff" fontFamily="Arial, sans-serif">
        VISA
      </text>
    </svg>
  );
}

function DebitCardLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 20" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="13" cy="10" r="7" fill="#EB001B" />
      <circle cx="19" cy="10" r="7" fill="#F79E1B" fillOpacity="0.9" />
      <circle cx="16" cy="10" r="7" fill="#FF5F00" fillOpacity="0.85" />
    </svg>
  );
}

function GooglePayLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 20" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M22.7 10.2v3.9h-1.2V4.9h3.3c.84 0 1.56.28 2.15.84.6.56.9 1.25.9 2.06 0 .84-.3 1.53-.9 2.09-.58.57-1.3.85-2.15.85h-2.1v-.53Zm0-4.2v3.1h2.13c.5 0 .91-.17 1.24-.5.34-.34.51-.74.51-1.24s-.17-.9-.5-1.23a1.65 1.65 0 0 0-1.24-.5h-2.14ZM31 8.4c.9 0 1.6.24 2.13.72.52.48.78 1.14.78 1.98v4h-1.15v-.9h-.05c-.5.74-1.16 1.11-1.99 1.11-.7 0-1.29-.21-1.76-.63a2.02 2.02 0 0 1-.71-1.58c0-.67.25-1.2.76-1.6.5-.4 1.18-.6 2.02-.6.72 0 1.31.13 1.78.4v-.28c0-.42-.17-.78-.5-1.08a1.7 1.7 0 0 0-1.17-.44c-.68 0-1.21.29-1.61.86l-1.06-.67c.58-.86 1.45-1.29 2.6-1.29Zm-1.55 4.72c0 .32.14.58.4.8.27.2.58.32.94.32.5 0 .96-.19 1.35-.56.4-.37.6-.81.6-1.31-.38-.3-.9-.46-1.58-.46-.5 0-.9.12-1.24.36-.32.24-.47.53-.47.85ZM40.6 8.6l-4 9.3H35.4l1.5-3.24-2.62-6.06h1.32l1.9 4.65h.02l1.84-4.65h1.32Z" fill="#5F6368"/>
      <path d="M15.4 9.8c0-.4-.03-.78-.1-1.15H9.9v2.18h3.1a2.65 2.65 0 0 1-1.15 1.74v1.44h1.86c1.09-1 1.72-2.48 1.72-4.21Z" fill="#4285F4"/>
      <path d="M9.9 15.4c1.55 0 2.86-.51 3.81-1.39l-1.86-1.44c-.52.35-1.19.55-1.95.55-1.5 0-2.77-1.01-3.22-2.37H4.76v1.49A5.9 5.9 0 0 0 9.9 15.4Z" fill="#34A853"/>
      <path d="M6.68 10.75a3.55 3.55 0 0 1 0-2.28V7h-1.92a5.92 5.92 0 0 0 0 5.24l1.92-1.49Z" fill="#FBBC04"/>
      <path d="M9.9 6.1c.84 0 1.6.29 2.19.86l1.64-1.63A5.83 5.83 0 0 0 9.9 3.7a5.9 5.9 0 0 0-5.14 3.01l1.92 1.49c.45-1.36 1.72-2.1 3.22-2.1Z" fill="#EA4335"/>
    </svg>
  );
}

function UpiLogo({ className }: { className?: string }) {
  return <img src="/upi-logo.png" alt="UPI" className={`${className ?? ""} object-contain`} />;
}

const paymentMethods = [
  { id: "credit", label: "Credit Card", Logo: CreditCardLogo },
  { id: "debit", label: "Debit Card", Logo: DebitCardLogo },
  { id: "gpay", label: "Google Pay", Logo: GooglePayLogo },
  { id: "upi", label: "UPI", Logo: UpiLogo },
] as const;

type PaymentMethodId = (typeof paymentMethods)[number]["id"];

function formatCardNumber(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function PaymentPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status, update } = useSession();

  const billing: Billing = searchParams.get("billing") === "monthly" ? "monthly" : "yearly";
  const plan = proPricing[billing];

  const [method, setMethod] = useState<PaymentMethodId>("credit");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [upiId, setUpiId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isCardMethod = method === "credit" || method === "debit";

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace(`/signin?callbackUrl=${encodeURIComponent(`/payment?billing=${billing}`)}`);
    }
  }, [status, billing, router]);

  const isCardValid =
    cardNumber.replace(/\s/g, "").length === 16 &&
    /^\d{2}\/\d{2}$/.test(expiry) &&
    cvc.length >= 3 &&
    name.trim().length > 1 &&
    country.length > 0;

  const isUpiValid = /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(upiId.trim());

  const handleSubscribe = async () => {
    setError(null);
    if (isCardMethod && !isCardValid) {
      setError("Please fill in all payment details correctly.");
      return;
    }
    if (method === "upi" && !isUpiValid) {
      setError("Please enter a valid UPI ID (e.g. name@bank).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/plan/activate", { method: "POST" });
      if (!res.ok) throw new Error("Activation failed");
      await update();
      router.push("/account?upgraded=1");
    } catch {
      setError("Something went wrong while processing your payment. Please try again.");
      setSubmitting(false);
    }
  };

  if (status !== "authenticated") {
    return (
      <div className="flex min-h-svh items-center justify-center bg-[#F8FAFC]">
        <Loader2 className="h-6 w-6 animate-spin text-[#0062fb]" />
      </div>
    );
  }

  return (
    <div className="min-h-svh bg-[#F8FAFC] flex items-center justify-center p-3 sm:p-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
      >
        {/* Left: order summary */}
        <div className="relative bg-gradient-to-br from-[#0050ce] via-[#0062fb] to-[#0040a3] text-white p-6 sm:p-7 flex flex-col overflow-hidden">
          <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] [background-size:20px_20px]" />

          <div className="relative">
            <Link
              href="/pricing"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>

            <p className="mt-4 text-sm text-[#bfd8fe]">Upgrade your plan</p>
            <p className="text-3xl font-bold mt-1">
              ₹{plan.price}
              <span className="text-base font-medium text-[#bfd8fe]">.00</span>
            </p>
            <p className="text-xs text-[#bfd8fe] mt-1.5 max-w-[26ch]">{plan.billedLabel}</p>

            <div className="mt-4 flex items-center gap-3 bg-white/10 rounded-2xl p-3">
              <div className="h-9 w-9 rounded-lg bg-white flex items-center justify-center shrink-0 p-1.5">
                <img src="/logo-icon.png" alt="ExResum" className="h-full w-full object-contain" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-sm">ExResum Pro</p>
                  <p className="font-semibold text-sm">₹{plan.price}.00</p>
                </div>
                <p className="text-xs text-[#bfd8fe] mt-1">
                  Unlimited downloads &amp; all 52+ premium templates
                </p>
              </div>
            </div>

            <ul className="mt-4 flex flex-col gap-1.5 text-sm text-[#d9e7fe]">
              {[
                "All 52+ Premium Templates",
                "Unlimited Downloads",
                "Word (.docx) Export",
                "Priority Support",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#a6c8fe]" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-4 border-t border-white/20 space-y-1.5">
              <div className="flex items-center justify-between text-sm text-[#bfd8fe]">
                <span>Subtotal</span>
                <span>₹{plan.price}.00</span>
              </div>
              <div className="flex items-center justify-between text-base font-semibold">
                <span>Total due today</span>
                <span>₹{plan.price}.00</span>
              </div>
            </div>
          </div>

          <div className="relative mt-4 md:mt-auto pt-4 flex items-center gap-2 text-xs text-[#bfd8fe]">
            <ShieldCheck className="h-4 w-4" />
            Secured, mock checkout — no card data is stored.
          </div>
        </div>

        {/* Right: payment form */}
        <div className="p-6 sm:p-7 flex flex-col gap-4">
          <div>
            <p className="text-sm font-semibold text-gray-900 mb-1.5">Billing frequency</p>
            <div className="grid grid-cols-2 gap-3">
              {(["monthly", "yearly"] as Billing[]).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => router.replace(`/payment?billing=${b}`)}
                  className={`relative rounded-xl border p-2.5 text-left transition-colors ${
                    billing === b
                      ? "border-[#0062fb] ring-1 ring-[#0062fb]"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {billing === b && (
                    <Check className="absolute top-2 right-2 h-4 w-4 text-[#0062fb]" />
                  )}
                  <p className="text-xs text-gray-500">{b === "monthly" ? "Pay monthly" : "Pay yearly"}</p>
                  <p className="text-sm font-semibold text-gray-900">
                    ₹{proPricing[b].price}
                    {b === "monthly" ? "/month" : "/year"}
                  </p>
                  {b === "yearly" && (
                    <span className="absolute top-2 right-2 text-[10px] font-bold bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">
                      Save 63%
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900 mb-1.5">Payment method</p>
            <div className="grid grid-cols-4 gap-2">
              {paymentMethods.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className={`h-10 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 px-1.5 transition-colors ${
                    method === m.id
                      ? "border-[#0062fb] ring-1 ring-[#0062fb] text-[#0040a3]"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <m.Logo className="h-5 w-7 shrink-0" />
                  <span className="truncate">{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="min-h-[172px]">
          {isCardMethod && (
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-2">Payment information</p>
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <Label htmlFor="cardNumber" className="text-gray-500 text-xs">
                      Card number
                    </Label>
                    <Input
                      id="cardNumber"
                      inputMode="numeric"
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      className="mt-1 h-9"
                    />
                  </div>
                  <div>
                    <Label htmlFor="expiry" className="text-gray-500 text-xs">
                      Expiry date
                    </Label>
                    <Input
                      id="expiry"
                      inputMode="numeric"
                      placeholder="MM/YY"
                      value={expiry}
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                      className="mt-1 h-9"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvc" className="text-gray-500 text-xs">
                      CVC
                    </Label>
                    <Input
                      id="cvc"
                      inputMode="numeric"
                      placeholder="3-digit code"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                      className="mt-1 h-9"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="name" className="text-gray-500 text-xs">
                      Name on card
                    </Label>
                    <Input
                      id="name"
                      placeholder="e.g John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1 h-9"
                    />
                  </div>

                  <div>
                    <Label htmlFor="country" className="text-gray-500 text-xs">
                      Country
                    </Label>
                    <select
                      id="country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="mt-1 flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Select country</option>
                      <option value="IN">India</option>
                      <option value="US">United States</option>
                      <option value="GB">United Kingdom</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                      <option value="OTHER">Other</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {method === "upi" && (
            <div className="h-full flex flex-col justify-center">
              <p className="text-sm font-semibold text-gray-900 mb-2">Pay via UPI</p>
              <Label htmlFor="upiId" className="text-gray-500 text-xs">
                UPI ID
              </Label>
              <Input
                id="upiId"
                placeholder="yourname@bank"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="mt-1 h-9"
              />
              <p className="text-xs text-gray-400 mt-1.5">
                You'll get a payment request on your UPI app to approve.
              </p>
            </div>
          )}

          {method === "gpay" && (
            <div className="h-full flex flex-col justify-center">
              <div className="rounded-xl border border-gray-200 p-3 flex items-center gap-3">
                <GooglePayLogo className="h-6 w-11 shrink-0" />
                <p className="text-xs text-gray-500">
                  You'll be redirected to Google Pay to approve this payment securely.
                </p>
              </div>
            </div>
          )}
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <Button
            size="lg"
            onClick={handleSubscribe}
            disabled={submitting}
            className="w-full gap-2 h-10 bg-[#0062fb] text-white hover:bg-[#0050ce] mt-auto"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
            Subscribe
          </Button>

          <p className="text-center text-xs text-gray-400 -mt-2">
            Signed in as {session?.user?.email}. You can cancel anytime from your account.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-svh items-center justify-center bg-[#F8FAFC]">
          <Loader2 className="h-6 w-6 animate-spin text-[#0062fb]" />
        </div>
      }
    >
      <PaymentPageInner />
    </Suspense>
  );
}
