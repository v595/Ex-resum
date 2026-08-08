"use client";

import { Navbar1 } from "@/components/ui/navbar-1";
import { Footer } from "@/components/ui/footer-section";
import { FooterRevealWrapper } from "@/components/ui/footer-reveal-wrapper";
import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { HelpCircle, ArrowRight } from "lucide-react";
import { Kicker } from "@/components/ui/kicker";
import { Button } from "@/components/ui/button";
import { CtaWaveBackground } from "@/components/ui/cta-wave-background";
import { FaqItem } from "@/components/ui/faq-item";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.4, ease: "easeOut" as const },
  }),
};

const faqCategories = [
  {
    category: "Getting Started",
    faqs: [
      {
        q: "How do I create a resume with ExResum?",
        a: "It's simple. Click 'Build My Resume', choose a template, fill in your details using our guided form, and download. The whole process takes under 20 minutes.",
      },
      {
        q: "Do I need to create an account to use ExResum?",
        a: "You can start building right away without an account. You'll need to create one when you're ready to save or download your resume.",
      },
      {
        q: "Can I upload my existing resume?",
        a: "Yes. You can upload your current resume and ExResum will parse your information and populate the fields automatically, saving you time.",
      },
    ],
  },
  {
    category: "Templates & Design",
    faqs: [
      {
        q: "How many templates are available?",
        a: "We offer 18+ professionally designed resume templates. Free users get access to 3 templates, while Pro and Annual plan users unlock all templates.",
      },
      {
        q: "Are the templates ATS-friendly?",
        a: "Yes. All ExResum templates are built with ATS (Applicant Tracking System) compatibility in mind. They use clean, machine-readable formatting so your resume gets parsed correctly.",
      },
      {
        q: "Can I customize the colors and fonts?",
        a: "Absolutely. Pro users can adjust colors, fonts, spacing, and section order to personalize their resume while keeping it professional and ATS-safe.",
      },
    ],
  },
  {
    category: "Downloads & Formats",
    faqs: [
      {
        q: "What file formats can I download my resume in?",
        a: "Free users can download in TXT format. Pro and Annual plan users can download in PDF, Word (.docx), and TXT formats.",
      },
      {
        q: "Can I download multiple versions of my resume?",
        a: "Yes. Pro and Annual plan subscribers get unlimited downloads, so you can create and download tailored versions for different job applications.",
      },
      {
        q: "Can I edit my resume after downloading?",
        a: "Yes. Your resume is saved to your account. You can return and edit it anytime, then re-download whenever you need an updated version.",
      },
    ],
  },
  {
    category: "Billing & Plans",
    faqs: [
      {
        q: "Is ExResum really free to use?",
        a: "Yes. The Basic plan is permanently free. You can build a resume, use 3 templates, and download in TXT format at no cost — no credit card required.",
      },
      {
        q: "How does the 14-day Pro trial work?",
        a: "You pay $1.95 to start the Pro trial. After 14 days, your plan automatically renews at $25.95 every 4 weeks. You can cancel at any time before the renewal.",
      },
      {
        q: "How do I cancel my subscription?",
        a: "You can cancel from your account settings at any time. Once cancelled, you'll retain Pro access until the end of your current billing period.",
      },
      {
        q: "What's the difference between Pro and Annual?",
        a: "Both plans include identical features. The Annual plan simply offers a better price — $5.95/month vs $25.95/4 weeks — saving you 79% when you commit for a full year.",
      },
    ],
  },
  {
    category: "AI & Content",
    faqs: [
      {
        q: "How does the AI writing assistant work?",
        a: "Our AI analyzes your job title and experience, then generates tailored resume bullet points, summaries, and skill suggestions. You can accept, edit, or regenerate any suggestion.",
      },
      {
        q: "What is the Resume Check feature?",
        a: "Resume Check scans your resume for 30+ common issues including formatting errors, weak action verbs, missing sections, and ATS compatibility problems. It gives you a score and improvement tips.",
      },
      {
        q: "Can ExResum write my resume for me?",
        a: "ExResum's AI provides ready-made content suggestions you can pick from, but you're always in control. Think of it as a co-writer that speeds up the process significantly.",
      },
    ],
  },
];


export default function FaqsPage() {
  const [openId, setOpenId] = useState<string | null>(null);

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
          <HelpCircle className="h-4 w-4" />
          Help Center
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
        >
          Frequently Asked Questions
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-500 max-w-xl mx-auto"
        >
          Got a question? We've got answers. Browse by category or scroll through them all.
        </motion.p>
      </section>

      {/* FAQ Categories */}
      <section className="px-4 pb-24 max-w-3xl mx-auto w-full">
        <Kicker>Browse by Topic</Kicker>
        {faqCategories.map((cat) => (
          <div key={cat.category} className="mb-10">
            <h2 className="text-lg font-bold text-gray-900 mb-4 px-1">{cat.category}</h2>
            <div className="flex flex-col gap-3">
              {cat.faqs.map((faq, i) => {
                const id = `${cat.category}-${faq.q}`;
                return (
                  <FaqItem
                    key={faq.q}
                    q={faq.q}
                    a={faq.a}
                    index={i}
                    isOpen={openId === id}
                    onToggle={() => setOpenId(openId === id ? null : id)}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* Still have questions */}
      <section className="px-4 pb-24 max-w-6xl mx-auto w-full">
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
                Contact Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Still have questions?</h2>
              <p className="text-blue-100 max-w-md">
                Our support team is available 7 days a week to help you out.
              </p>
            </div>
            <a href="mailto:support@exresum.com" className="shrink-0">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-10 gap-2 rounded-full font-bold">
                Contact Support <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </motion.div>
      </section>
      </FooterRevealWrapper>

      <Footer />
    </div>
  );
}
