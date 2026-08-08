"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Navbar1 } from "@/components/ui/navbar-1";
import { Footer } from "@/components/ui/footer-section";
import { FooterRevealWrapper } from "@/components/ui/footer-reveal-wrapper";
import { animate, motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, X, Zap, Star, Loader2, CheckCircle2 } from "lucide-react";
import { Kicker } from "@/components/ui/kicker";
import { SiteCta } from "@/components/ui/site-cta";
import { FaqItem } from "@/components/ui/faq-item";
import Link from "next/link";
import { proPricing, type Billing } from "@/lib/pricing";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

function AnimatedPrice({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prevValue = useRef(value);

  useEffect(() => {
    const controls = animate(prevValue.current, value, {
      duration: 0.5,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    prevValue.current = value;
    return () => controls.stop();
  }, [value]);

  return <>₹{display}</>;
}

const basicFeatures = [
  { text: "Access to Resume Builder", included: true },
  { text: "4 Free Templates", included: true },
  { text: "Live ATS Score", included: true },
  { text: "TXT & PDF Download", included: true },
  { text: "1 Free Download", included: true },
  { text: "All 52+ Premium Templates", included: false },
  { text: "Unlimited Downloads", included: false },
  { text: "Word (.docx) Export", included: false },
];

const proFeatures = [
  { text: "Access to Resume Builder", included: true },
  { text: "All 52+ Premium Templates", included: true },
  { text: "Live ATS Score", included: true },
  { text: "Unlimited Downloads", included: true },
  { text: "TXT, PDF & Word Export", included: true },
  { text: "Full 15-Point Resume Check", included: true },
  { text: "Custom Resume Colors", included: true },
  { text: "Priority Support", included: true },
];

const faqs = [
  {
    q: "Can I cancel anytime?",
    a: "Yes. You can cancel your subscription at any time from your account settings. No questions asked.",
  },
  {
    q: "Is the free plan really free?",
    a: "Absolutely. The Basic plan is free forever. You can build and download your resume in TXT format without entering any payment info.",
  },
  {
    q: "What's the difference between monthly and yearly billing?",
    a: "Both unlock the same Pro features. Monthly is ₹59/month; Yearly is a flat ₹259 billed once a year — a much bigger saving if you're planning ahead.",
  },
];

const testimonials = [
  { name: "Rohan V.", role: "Product Manager, Bengaluru", text: "Upgraded to Pro for one job hunt and it paid for itself — three offers in a month. Worth every rupee.", stars: 5 },
  { name: "Ananya S.", role: "UX Designer, Pune", text: "The yearly plan is a steal compared to what I was paying elsewhere. Unlimited downloads made applying so much faster.", stars: 5 },
  { name: "Karthik R.", role: "Data Analyst, Hyderabad", text: "Started free, upgraded once I saw the full Resume Check. Clean pricing, no hidden charges — exactly what I wanted.", stars: 5 },
];

function BillingToggle({ billing, onChange }: { billing: Billing; onChange: (b: Billing) => void }) {
  const monthlyRef = useRef<HTMLButtonElement>(null);
  const yearlyRef = useRef<HTMLButtonElement>(null);
  const [pill, setPill] = useState({ left: 4, width: 0 });

  useLayoutEffect(() => {
    const el = billing === "monthly" ? monthlyRef.current : yearlyRef.current;
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, [billing]);

  return (
    <div className="relative inline-flex items-center bg-gray-100 rounded-full p-1 mx-auto">
      <motion.div
        className="absolute top-1 bottom-1 rounded-full bg-white shadow-sm"
        animate={{ left: pill.left, width: pill.width }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      />
      <button
        ref={monthlyRef}
        onClick={() => onChange("monthly")}
        className={`relative z-10 whitespace-nowrap px-5 py-1.5 rounded-full text-sm font-medium transition-colors ${
          billing === "monthly" ? "text-gray-900" : "text-gray-500"
        }`}
      >
        Monthly
      </button>
      <button
        ref={yearlyRef}
        onClick={() => onChange("yearly")}
        className={`relative z-10 flex items-center whitespace-nowrap gap-1.5 px-5 py-1.5 rounded-full text-sm font-medium transition-colors ${
          billing === "yearly" ? "text-gray-900" : "text-gray-500"
        }`}
      >
        Yearly
        <span className="text-[10px] font-bold bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full whitespace-nowrap">
          SAVE 63%
        </span>
      </button>
    </div>
  );
}

function ProPlanButton({ highlight, billing }: { highlight: boolean; billing: Billing }) {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);

  const isPro = session?.user?.plan === "annual";

  const handleClick = () => {
    const target = `/payment?billing=${billing}`;
    if (status !== "authenticated") {
      router.push(`/signin?callbackUrl=${encodeURIComponent(target)}`);
      return;
    }
    setLoading(true);
    router.push(target);
  };

  if (isPro) {
    return (
      <Button size="lg" disabled className="w-full gap-2 bg-green-600 text-white opacity-90 cursor-default">
        <CheckCircle2 className="h-4 w-4" />
        Pro Plan Active
      </Button>
    );
  }

  return (
    <Button
      size="lg"
      onClick={handleClick}
      disabled={loading}
      className={`w-full gap-2 ${
        highlight ? "bg-white text-blue-600 hover:bg-blue-50" : "bg-blue-600 text-white hover:bg-blue-700"
      }`}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      Get Pro
    </Button>
  );
}

export default function PricingPage() {
  const [billing, setBilling] = useState<Billing>("yearly");
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const pro = proPricing[billing];

  return (
    <div className="relative flex min-h-svh flex-col bg-[#F8FAFC]">
      <FooterRevealWrapper>
      <Navbar1 />

      {/* Header */}
      <section className="px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600 mb-6"
        >
          <Zap className="h-4 w-4" />
          Simple, Transparent Pricing
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
        >
          Pricing With One Goal:
          <br />
          <span className="text-blue-600">To Get You Hired</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-500 max-w-xl mx-auto mb-8"
        >
          Start for free. Upgrade when you're ready to unlock the full power of ExResum.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <BillingToggle billing={billing} onChange={setBilling} />
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="px-4 pb-16 max-w-5xl mx-auto w-full">
        <Kicker>Choose Your Plan</Kicker>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto items-stretch">
          {/* Basic */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="relative rounded-2xl p-8 border border-gray-100 bg-white text-gray-900 flex flex-col gap-6 transition-colors hover:border-blue-600"
          >
            <div>
              <h3 className="font-bold text-lg mb-1 text-gray-900">Basic</h3>
              <div className="flex items-end gap-1">
                <span className="text-4xl font-bold text-gray-900">Free</span>
              </div>
              <p className="text-xs mt-1 text-gray-400">Start for free, no credit card needed.</p>
            </div>

            <ul className="flex flex-col gap-3 text-sm">
              {basicFeatures.map((f) => (
                <li key={f.text} className="flex items-center gap-2">
                  {f.included ? (
                    <Check className="h-4 w-4 shrink-0 text-blue-600" />
                  ) : (
                    <X className="h-4 w-4 shrink-0 text-gray-300" />
                  )}
                  <span className={!f.included ? "text-gray-300" : ""}>{f.text}</span>
                </li>
              ))}
            </ul>

            <Link href="/templates" className="mt-auto">
              <Button size="lg" className="w-full bg-blue-600 text-white hover:bg-blue-700">
                Get Started Free
              </Button>
            </Link>
          </motion.div>

          {/* Pro */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="relative rounded-2xl p-8 border border-blue-600 bg-blue-600 text-white flex flex-col gap-6 shadow-xl shadow-blue-200 mt-3 md:mt-0"
          >
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
              Most Popular
            </span>

            <div>
              <h3 className="font-bold text-lg mb-1 text-white">Pro</h3>
              <div className="flex items-end gap-1">
                <span className="text-4xl font-bold text-white tabular-nums">
                  <AnimatedPrice value={pro.price} />
                </span>
                <span className="text-sm mb-1 text-blue-100">{pro.suffix}</span>
              </div>
              <p className="text-xs mt-1 text-blue-100">{pro.sub}</p>
            </div>

            <ul className="flex flex-col gap-3 text-sm">
              {proFeatures.map((f) => (
                <li key={f.text} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-blue-200" />
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto">
              <ProPlanButton highlight billing={billing} />
            </div>
          </motion.div>
        </div>

        {/* Testimonials */}
        <div className="mt-16 sm:mt-20 overflow-hidden">
          <Kicker>Testimonials</Kicker>
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">Loved by Subscribers</h2>
          <p className="text-center text-gray-500 mb-10 max-w-xl mx-auto">
            Here's what job seekers on Pro have to say.
          </p>
          <div className="relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="animate-marquee hover:[animation-play-state:paused] flex w-max">
              {[...testimonials, ...testimonials].map((t, i) => (
                <div
                  key={`${t.name}-${i}`}
                  className="bg-white rounded-2xl p-6 border border-gray-100 w-[320px] shrink-0 mr-6"
                >
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mb-4">&ldquo;{t.text}&rdquo;</p>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mini FAQs */}
        <div className="mt-16 sm:mt-20">
          <Kicker>FAQ</Kicker>
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Common Questions</h2>
          <div className="flex flex-col gap-3 max-w-3xl mx-auto">
            {faqs.map((faq, i) => (
              <FaqItem
                key={faq.q}
                q={faq.q}
                a={faq.a}
                index={i}
                isOpen={openFaqId === faq.q}
                onToggle={() => setOpenFaqId(openFaqId === faq.q ? null : faq.q)}
              />
            ))}
          </div>
        </div>
      </section>

      <SiteCta
        title="Still Not Sure Which Plan?"
        subtitle="Start free and upgrade anytime — no risk, no credit card needed."
        primaryLabel="Browse Templates"
        primaryHref="/templates"
        secondaryLabel="Sign In"
        secondaryHref="/signin"
      />
      </FooterRevealWrapper>

      <Footer />
    </div>
  );
}
