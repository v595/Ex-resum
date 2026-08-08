"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Navbar1 } from "@/components/ui/navbar-1";
import { Footer } from "@/components/ui/footer-section";
import { FooterRevealWrapper } from "@/components/ui/footer-reveal-wrapper";
import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import { Download, Star, Sparkles, LayoutTemplate, ShieldCheck, ArrowRight, Lock } from "lucide-react";
import { Kicker } from "@/components/ui/kicker";
import { SiteCta } from "@/components/ui/site-cta";
import { UpgradeCvButton } from "@/components/ui/upgrade-cv-button";
import { ResumeLayout } from "@/components/ui/resume-layouts";
import {
  resumeTemplates,
  sampleResumeData,
  templateGroups,
  isPremiumTemplate,
  type ResumeTemplate,
  type TemplateGroup,
} from "@/lib/resume-templates";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: Math.min(i, 12) * 0.04, duration: 0.4, ease: "easeOut" as const },
  }),
};

const categories: TemplateGroup[] = templateGroups;

function parseDownloads(value: string): number {
  const num = parseFloat(value);
  return value.toLowerCase().includes("k") ? num * 1000 : num;
}

const totalDownloads = resumeTemplates.reduce((sum, t) => sum + parseDownloads(t.downloads), 0);
const totalDownloadsLabel = `${Math.round(totalDownloads / 1000)}K+`;
const avgRating = (
  resumeTemplates.reduce((sum, t) => sum + t.rating, 0) / resumeTemplates.length
).toFixed(1);

function scrollToGrid() {
  document.getElementById("template-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

function TemplatePreview({
  tpl,
  aspectClassName = "aspect-square",
  className = "",
}: {
  tpl: ResumeTemplate;
  aspectClassName?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.28);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / A4_WIDTH);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative w-full ${aspectClassName} overflow-hidden rounded-xl border border-gray-100 bg-white ${className}`}
    >
      <div
        style={{
          width: A4_WIDTH,
          height: A4_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        <ResumeLayout data={sampleResumeData} tpl={tpl} />
      </div>
    </div>
  );
}

const heroTemplateIds = ["t01", "t25", "t17", "t46"];

function TemplatesHeroMockup() {
  const cards = heroTemplateIds
    .map((id) => resumeTemplates.find((t) => t.id === id))
    .filter((t): t is ResumeTemplate => Boolean(t));
  const mid = (cards.length - 1) / 2;

  return (
    <div className="relative mx-auto h-[300px] sm:h-[360px] md:h-[400px] w-full max-w-md flex items-center justify-center">
      {/* Floating gradient blobs */}
      <motion.div
        aria-hidden
        animate={{ x: [0, 20, 0], y: [0, 15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-10 -left-10 h-56 w-56 rounded-full bg-blue-200/40 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ x: [0, -20, 0], y: [0, -15, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 rounded-full bg-indigo-200/40 blur-3xl"
      />

      {cards.map((tpl, i) => {
        const offset = i - mid;
        return (
          <motion.div
            key={tpl.id}
            className="absolute w-32 sm:w-40 md:w-44"
            style={{ zIndex: 10 - Math.abs(offset) }}
            initial={{ opacity: 0, y: 50, x: 0, rotate: 0 }}
            animate={{ opacity: 1, y: 0, x: offset * 78, rotate: offset * 8 }}
            transition={{ duration: 0.6, delay: 0.15 * i, ease: "easeOut" }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: 0.5 + i * 0.2 }}
            >
              <TemplatePreview
                tpl={tpl}
                aspectClassName="aspect-[210/297]"
                className="shadow-2xl border-4 border-white"
              />
            </motion.div>
          </motion.div>
        );
      })}

      {/* Floating badges */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 1, type: "spring" }}
        className="absolute -bottom-2 left-2 sm:left-6"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-1.5 rounded-xl bg-white shadow-xl px-3 py-2 z-20 relative"
        >
          <ShieldCheck className="h-4 w-4 text-green-500" />
          <span className="text-xs font-semibold text-gray-700">ATS-Ready</span>
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 1.2, type: "spring" }}
        className="absolute -top-2 right-2 sm:right-6"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-1.5 rounded-xl bg-white shadow-xl px-3 py-2 z-20 relative"
        >
          <LayoutTemplate className="h-4 w-4 text-blue-500" />
          <span className="text-xs font-semibold text-gray-700">{resumeTemplates.length}+ Templates</span>
        </motion.div>
      </motion.div>
      <motion.div
        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-4 left-0 hidden sm:block"
      >
        <Sparkles className="h-5 w-5 text-blue-300" />
      </motion.div>
      <motion.div
        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        className="absolute bottom-8 right-0 hidden sm:block"
      >
        <Sparkles className="h-4 w-4 text-yellow-300" />
      </motion.div>
    </div>
  );
}

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState<TemplateGroup>("Professional");
  const { data: session } = useSession();
  const isAnnual = session?.user?.plan === "annual";

  const filtered = resumeTemplates.filter((t) => t.group === activeCategory);

  return (
    <div className="relative flex min-h-svh flex-col bg-[#F8FAFC]">
      <FooterRevealWrapper>
        <Navbar1 />

        {/* Hero */}
        <section className="px-4 pt-12 sm:pt-16 pb-4 max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600 mb-5"
            >
              <Sparkles className="h-4 w-4" /> {resumeTemplates.length}+ Templates, 4 Categories
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              A Template for Every Career Move
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-500 max-w-md mx-auto md:mx-0"
            >
              Browse professionally designed, ATS-friendly resume templates. Pick one, fill in
              your details in our live editor, and download a polished PDF in minutes.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-3 mt-7 justify-center md:justify-start"
            >
              <Link href="/builder/t01">
                <Button size="lg" className="w-full sm:w-auto gap-2 bg-blue-600 hover:bg-blue-700 text-white px-7 rounded-full">
                  Start Building Free <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <UpgradeCvButton />
            </motion.div>

            {/* Quick category shortcuts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-2 mt-5 justify-center md:justify-start"
            >
              {templateGroups.map((group) => (
                <button
                  key={group}
                  onClick={() => {
                    setActiveCategory(group);
                    scrollToGrid();
                  }}
                  className="px-3 py-1 rounded-full text-xs font-medium border border-gray-200 bg-white text-gray-600 hover:border-blue-300 hover:text-blue-600 transition-colors"
                >
                  {group}
                </button>
              ))}
            </motion.div>

            {/* Trust stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-6 mt-7 justify-center md:justify-start"
            >
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-semibold text-gray-900">{avgRating}</span>
                <span className="text-xs text-gray-400">avg. rating</span>
              </div>
              <div className="h-4 w-px bg-gray-200" />
              <div className="flex items-center gap-1.5">
                <Download className="h-4 w-4 text-blue-500" />
                <span className="text-sm font-semibold text-gray-900">{totalDownloadsLabel}</span>
                <span className="text-xs text-gray-400">downloads</span>
              </div>
            </motion.div>
          </div>

          <TemplatesHeroMockup />
        </section>

        {/* Header */}
        <section id="template-grid" className="px-4 pt-8 pb-12 sm:pb-16 text-center scroll-mt-24">
          <Kicker>Browse Templates</Kicker>
          {/* Category Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-2 px-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  cat === activeCategory
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
          <p className="mt-3 text-xs text-gray-400">
            {filtered.length} template{filtered.length === 1 ? "" : "s"} in {activeCategory}
          </p>
        </section>

        {/* Templates Grid */}
        <section className="px-4 pb-20 max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filtered.map((tpl, i) => (
              <motion.div
                key={tpl.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group rounded-2xl border border-gray-200 bg-white p-3 sm:p-4 flex flex-col gap-3 hover:shadow-md transition-shadow"
              >
                {/* Real template preview */}
                <Link href={`/builder/${tpl.id}`} className="relative block">
                  <TemplatePreview tpl={tpl} />
                  <div className="absolute inset-0 bg-blue-600/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-blue-600">
                      Edit &amp; Use
                    </span>
                  </div>
                  <span className="absolute top-2 right-2 text-[10px] sm:text-xs font-semibold bg-blue-600 text-white px-2 py-0.5 rounded-full">
                    {tpl.badge}
                  </span>
                  {isPremiumTemplate(tpl.id) && !isAnnual && (
                    <span className="absolute top-2 left-2 flex items-center gap-1 text-[10px] sm:text-xs font-semibold bg-gray-900/85 text-white px-2 py-0.5 rounded-full">
                      <Lock className="h-3 w-3" /> Pro
                    </span>
                  )}
                </Link>

                <div>
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base">{tpl.name}</h3>
                  <div className="flex items-center gap-2 mt-1 text-[11px] sm:text-xs text-gray-400">
                    <span>{tpl.group}</span>
                    <span className="flex items-center gap-0.5">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      {tpl.rating}
                    </span>
                    <span>· {tpl.downloads} downloads</span>
                  </div>
                </div>

                <Link href={`/builder/${tpl.id}`} className="mt-auto">
                  <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-1.5">
                    {isPremiumTemplate(tpl.id) && !isAnnual ? (
                      <Lock className="h-3.5 w-3.5" />
                    ) : (
                      <Download className="h-3.5 w-3.5" />
                    )}
                    Use This Template
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        <SiteCta
          title="Found Your Perfect Template?"
          subtitle="Fill in your details, download in seconds, and start applying with confidence."
          primaryLabel="View Pricing"
          primaryHref="/pricing"
          secondaryLabel="Sign In"
          secondaryHref="/signin"
        />
      </FooterRevealWrapper>

      <Footer />
    </div>
  );
}
