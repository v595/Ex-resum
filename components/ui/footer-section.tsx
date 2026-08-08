'use client';

import React from 'react';
import Link from 'next/link';

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

type FooterLink = {
  title: string;
  href: string;
  icon?: ({ className }: { className?: string }) => React.JSX.Element;
};

const footerLinks: { label: string; links: FooterLink[] }[] = [
  {
    label: 'Product',
    links: [
      { title: 'Features', href: '/#features' },
      { title: 'Pricing', href: '/pricing' },
      { title: 'Testimonials', href: '/#testimonials' },
      { title: 'Integration', href: '/' },
    ],
  },
  {
    label: 'Company',
    links: [
      { title: 'FAQs', href: '/faqs' },
      { title: 'About Us', href: '/about' },
      { title: 'Privacy Policy', href: '/privacy' },
      { title: 'Terms of Service', href: '/terms' },
      { title: 'Legal Notice', href: '/legal' },
    ],
  },
  {
    label: 'Resources',
    links: [
      { title: 'Blog', href: '/blog' },
      { title: 'Changelog', href: '/changelog' },
      { title: 'Brand', href: '/brand' },
      { title: 'Help', href: '/help' },
    ],
  },
  {
    label: 'Social Links',
    links: [
      { title: 'Facebook', href: '#', icon: FacebookIcon },
      { title: 'Instagram', href: '#', icon: InstagramIcon },
      { title: 'Youtube', href: '#', icon: YoutubeIcon },
      { title: 'LinkedIn', href: '#', icon: LinkedinIcon },
    ],
  },
];

const smokeWisps = [
  { left: '12%', size: 90, duration: '7s', delay: '0s' },
  { left: '24%', size: 130, duration: '9s', delay: '1.5s' },
  { left: '37%', size: 70, duration: '6s', delay: '3s' },
  { left: '48%', size: 150, duration: '10s', delay: '0.5s' },
  { left: '58%', size: 85, duration: '7.5s', delay: '2.5s' },
  { left: '69%', size: 120, duration: '8.5s', delay: '4s' },
  { left: '80%', size: 95, duration: '6.5s', delay: '1s' },
  { left: '90%', size: 110, duration: '9.5s', delay: '3.5s' },
];

export function Footer() {
  return (
    <footer
      className="fixed bottom-0 left-0 right-0 w-full z-0 min-h-screen flex flex-col"
      style={{ background: 'linear-gradient(to bottom, #2563EB 0%, #1a40a0 40%, #000000 100%)' }}
    >
      {/* Top — links grid */}
      <div className="px-8 md:px-16 pt-10 pb-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Logo + copyright */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-3">
            <div className="h-12">
              <img
                src="/logo.png"
                alt="ExResum"
                className="h-12 w-auto object-contain brightness-0 invert drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]"
              />
            </div>
            <p className="text-sm text-white/50 mt-2">
              We build Modern, Creative and ATS Friendly Resume that helps your Enhance a Career and Goals...
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((section) => (
            <div key={section.label}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90 mb-3">
                {section.label}
              </h3>
              <ul className="flex flex-col gap-2 text-base">
                {section.links.map((link) => (
                  <li key={link.title}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-white/50 hover:text-white transition-colors"
                    >
                      {link.icon && <link.icon className="size-4" />}
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Big brand name — center, grows to fill space */}
      <div className="relative flex-1 flex items-end justify-center leading-none overflow-hidden select-none px-4 md:px-8 pb-12">
        {/* Smoke rising from the base of the text */}
        <div className="absolute inset-0 pointer-events-none z-10">
          {smokeWisps.map((s, i) => (
            <div
              key={i}
              className="absolute bottom-0 rounded-full smoke-wisp"
              style={{
                left: s.left,
                width: s.size,
                height: s.size,
                background: 'radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.08) 40%, rgba(255,255,255,0) 65%)',
                filter: 'blur(28px)',
                animationDuration: s.duration,
                animationDelay: s.delay,
              }}
            />
          ))}
        </div>

        <span
          className="relative z-0 font-black block text-center smoky-text"
          style={{
            fontSize: 'clamp(5rem, 18vw, 18rem)',
            lineHeight: 0.85,
            background: 'linear-gradient(135deg, #ffffff 0%, #9a9aa5 20%, #ffffff 40%, #4a4a55 60%, #ffffff 80%, rgba(0,0,0,0.45) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          ExResum
        </span>
      </div>

      {/* Bottom bar */}
      <div
        className="flex flex-wrap justify-between items-center gap-4 px-8 md:px-16 py-3 text-xs text-white/50"
        style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
      >
        <span>© {new Date().getFullYear()} ExResum. All rights reserved.</span>
        <span>AI Resume Builder</span>
        <a href="#" className="hover:text-white transition-colors">Instagram</a>
        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
      </div>
    </footer>
  );
}
