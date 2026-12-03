"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { WHATSAPP_URL } from "@/lib/site";
import { EASE_LUX } from "./Reveal";
import { IconWhatsApp } from "./icons";

const LINKS = [
  { href: "#villa", label: "Villa" },
  { href: "#ozellikler", label: "Özellikler" },
  { href: "#galeri", label: "Galeri" },
  { href: "#icmekan", label: "İç Mekan" },
  { href: "#konum", label: "Konum" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE_LUX, delay: 2.4 }}
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${
        scrolled
          ? "border-cream/10 bg-night/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Ana menü"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8"
      >
        <a
          href="#top"
          className="font-display text-lg tracking-wide text-cream md:text-xl"
        >
          Lora <em className="font-light italic text-amber-bright">Bungalov</em>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[12px] font-medium uppercase tracking-wide2 text-sand transition-colors duration-200 hover:text-cream"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-cream/20 px-4 text-[13px] font-medium text-cream transition-colors duration-200 hover:border-amber hover:text-amber-bright md:px-5"
        >
          <IconWhatsApp className="h-4 w-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </nav>
    </motion.header>
  );
}
