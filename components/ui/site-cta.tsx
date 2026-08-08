"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaWaveBackground } from "@/components/ui/cta-wave-background";

interface SiteCtaProps {
  kicker?: string;
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function SiteCta({
  kicker = "Get Started",
  title = "Ready to Build Your Resume?",
  subtitle = "Start for free. No credit card required. Your next job is one resume away.",
  primaryLabel = "View Pricing",
  primaryHref = "/pricing",
  secondaryLabel = "Sign In",
  secondaryHref = "/signin",
}: SiteCtaProps) {
  return (
    <section className="px-4 py-24 max-w-6xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden bg-blue-600 rounded-2xl p-8 md:p-12 text-white"
      >
        <CtaWaveBackground />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 text-left">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-100 bg-white/10 px-3 py-1 rounded-full mb-3">
              {kicker}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
            <p className="text-blue-100 max-w-md">{subtitle}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <Link href={primaryHref}>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-10 gap-2 rounded-full font-bold">
                {primaryLabel} <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href={secondaryHref}>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white bg-[lab(44.0605_29.0279_-86.0352)] hover:bg-white/10 hover:text-white px-10 rounded-full font-bold"
              >
                {secondaryLabel}
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
