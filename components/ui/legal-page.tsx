"use client";

import { motion } from "framer-motion";
import { Navbar1 } from "@/components/ui/navbar-1";
import { Footer } from "@/components/ui/footer-section";
import { FooterRevealWrapper } from "@/components/ui/footer-reveal-wrapper";
import { Kicker } from "@/components/ui/kicker";
import { type LucideIcon } from "lucide-react";

export type LegalSection = {
  heading: string;
  body: string[];
};

type LegalPageProps = {
  icon: LucideIcon;
  kicker: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export function LegalPage({ icon: Icon, kicker, title, updated, intro, sections }: LegalPageProps) {
  return (
    <div className="relative flex min-h-svh flex-col bg-[#F8FAFC]">
      <FooterRevealWrapper>
        <Navbar1 />

        <section className="px-4 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600 mb-6"
          >
            <Icon className="h-4 w-4" />
            {kicker}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-500 max-w-xl mx-auto"
          >
            Last updated: {updated}
          </motion.p>
        </section>

        <section className="px-4 pb-24 max-w-3xl mx-auto w-full">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10">
            <p className="text-gray-600 leading-relaxed mb-8">{intro}</p>

            <div className="flex flex-col gap-8">
              {sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="text-lg font-bold text-gray-900 mb-3">{section.heading}</h2>
                  <div className="flex flex-col gap-3">
                    {section.body.map((paragraph, i) => (
                      <p key={i} className="text-sm text-gray-600 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <Kicker>Questions?</Kicker>
            <p className="text-sm text-gray-500">
              Reach out at{" "}
              <a href="mailto:support@exresum.com" className="text-blue-600 font-medium hover:underline">
                support@exresum.com
              </a>
            </p>
          </div>
        </section>
      </FooterRevealWrapper>

      <Footer />
    </div>
  );
}
