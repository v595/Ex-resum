"use client";

import * as React from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const navItems = [
  { name: "Templates", href: "#templates" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export function AnimatedNavFramer() {
  const [scrolled, setScrolled] = React.useState(false);
  const [activeLink, setActiveLink] = React.useState("Home");

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 10);
  });

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring" as const, damping: 20, stiffness: 200 }}
        style={{
          display: "flex",
          alignItems: "center",
          height: "68px",
          borderRadius: "9999px",
          border: "1px solid #E5E7EB",
          backgroundColor: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          boxShadow: scrolled
            ? "0 8px 24px rgba(15,23,42,0.10)"
            : "0 4px 16px rgba(15,23,42,0.07)",
          padding: "0 8px 0 16px",
          gap: "4px",
          minWidth: "560px",
          transition: "box-shadow 300ms ease",
        }}
      >
        {/* Logo — left */}
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            flexShrink: 0,
            marginRight: "8px",
          }}
        >
          <img
            src="/logo.png"
            alt="ExResum"
            style={{
              height: "40px",
              width: "110px",
              objectFit: "contain",
              objectPosition: "center center",
              transform: "scale(2)",
              transformOrigin: "left center"
            }}
          />
        </a>

        {/* Divider */}
        <div style={{ width: "1px", height: "20px", backgroundColor: "#E5E7EB", marginRight: "8px", flexShrink: 0 }} />

        {/* Nav links — center */}
        <div style={{ display: "flex", alignItems: "center", gap: "2px", flex: 1, justifyContent: "center" }}>
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              href={item.href}
              active={activeLink === item.name}
              onClick={() => setActiveLink(item.name)}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Sign in — right */}
        <div style={{ flexShrink: 0, marginLeft: "8px" }}>
          <SignInButton href="#">Sign in</SignInButton>
        </div>
      </motion.nav>
    </div>
  );
}

function NavLink({
  href,
  children,
  active,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        padding: "5px 12px",
        fontSize: "14px",
        fontWeight: 500,
        color: active ? "#2563EB" : hovered ? "#2563EB" : "#374151",
        textDecoration: "none",
        borderRadius: "9999px",
        backgroundColor:
          active || hovered ? "rgba(37,99,235,0.07)" : "transparent",
        transition: "color 250ms ease, background-color 250ms ease",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </a>
  );
}

function SignInButton({ href, children }: { href: string; children: React.ReactNode }) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "7px 18px",
        fontSize: "14px",
        fontWeight: 600,
        color: hovered ? "#ffffff" : "#2563EB",
        textDecoration: "none",
        borderRadius: "9999px",
        backgroundColor: hovered ? "#2563EB" : "transparent",
        border: "1.5px solid #2563EB",
        transition: "color 250ms ease, background-color 250ms ease",
        display: "inline-block",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </a>
  );
}
