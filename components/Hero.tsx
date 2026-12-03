"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { WHATSAPP_URL, LOCATION_LABEL } from "@/lib/site";
import { EASE_LUX } from "./Reveal";
import { IconWhatsApp } from "./icons";

/* Harf harf maske animasyonlu başlık satırı */
function MaskedLine({
  text,
  baseDelay,
  className,
  letterStagger = 0.045,
}: {
  text: string;
  baseDelay: number;
  className?: string;
  letterStagger?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <span className={`block overflow-hidden ${className ?? ""}`}>
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          className="inline-block will-change-transform"
          initial={reduce ? { opacity: 0 } : { y: "118%", rotate: 5, opacity: 0.6 }}
          animate={reduce ? { opacity: 1 } : { y: "0%", rotate: 0, opacity: 1 }}
          transition={{
            duration: 1.15,
            ease: EASE_LUX,
            delay: baseDelay + i * letterStagger,
          }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  /* Hero, uzun bir raya sabitlenir: scroll ile görsel hafif büyür,
     içerik yukarı süzülür ve sahne karararak içeriğe bağlanır. */
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const dim = useTransform(scrollYProgress, [0, 0.85], [0, 0.82]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], [0, -110]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  return (
    <div ref={trackRef} className="h-hero-track relative">
      <section
        aria-label="Lora Bungalov Sapanca"
        className="h-hero sticky top-0 overflow-hidden bg-night"
      >
        {/* Tam ekran kapak görseli */}
        <motion.div
          style={reduce ? undefined : { scale: imgScale }}
          className="absolute inset-0"
        >
          <motion.div
            initial={reduce ? undefined : { scale: 1.08 }}
            animate={reduce ? undefined : { scale: 1 }}
            transition={{ duration: 3.2, ease: EASE_LUX }}
            className="h-full w-full"
          >
            <Image
              src="/assets/hero.jpg"
              alt="Lora Bungalov Sapanca — gece aydınlatmalı A-frame bungalov ve özel havuz"
              fill
              sizes="100vw"
              priority
              className="object-cover object-center"
            />
          </motion.div>
        </motion.div>

        {/* Okunabilirlik karartmaları */}
        <div className="pointer-events-none absolute inset-0 bg-night/45 md:bg-night/40" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-night to-transparent" />

        {/* Scroll'a bağlı karartma */}
        <motion.div
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 bg-night"
        />

        {/* Açılış perdesi: koyudan sahneye */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.6, delay: 0.25, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 z-10 bg-night"
        />

        {/* İçerik */}
        <motion.div
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
          className="relative z-20 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 text-center lg:items-start lg:px-8 lg:text-left"
        >
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE_LUX, delay: 0.55 }}
            className="text-[11px] font-semibold uppercase tracking-eyebrow text-amber-bright md:text-xs"
          >
            Göl Manzaralı A-Frame Bungalov
          </motion.p>

          <h1 className="mt-6 font-display font-light text-cream">
            <MaskedLine
              text="SAPANCA"
              baseDelay={0.7}
              letterStagger={0.06}
              className="text-[clamp(1.3rem,4vw,2.4rem)] leading-none tracking-[0.55em] [text-indent:0.55em] lg:text-[clamp(1.2rem,1.9vw,1.9rem)] lg:[text-indent:0]"
            />
            <MaskedLine
              text="LORA BUNGALOV"
              baseDelay={1.0}
              letterStagger={0.05}
              className="mt-3 text-[clamp(2.3rem,9.5vw,7rem)] leading-[0.95] tracking-tight lg:text-[clamp(3rem,5.6vw,5.8rem)]"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE_LUX, delay: 1.9 }}
            className="mt-7 max-w-xl text-balance text-base leading-relaxed text-cream/85 md:text-lg"
          >
            Doğanın kalbinde, gözlerden uzak, tamamen size özel bir kaçamak.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE_LUX, delay: 2.15 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start"
          >
            <a
              href="#rezervasyon"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-amber px-8 text-sm font-semibold tracking-wide text-night transition-colors duration-200 hover:bg-amber-bright"
            >
              Rezervasyon
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-cream/30 px-8 text-sm font-medium text-cream transition-colors duration-200 hover:border-amber hover:text-amber-bright"
            >
              <IconWhatsApp className="h-4 w-4" />
              WhatsApp&apos;tan Ulaşın
            </a>
          </motion.div>
        </motion.div>

        {/* Konum detayı — editoryal dokunuş */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 2.6 }}
          className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 -rotate-90 text-[10px] uppercase tracking-[0.35em] text-cream/40 lg:block"
        >
          {LOCATION_LABEL}
        </motion.p>

        {/* Scroll göstergesi */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 2.7 }}
          style={{ opacity: cueOpacity }}
          className="absolute inset-x-0 bottom-7 z-20 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] font-medium uppercase tracking-eyebrow text-cream/60">
            Keşfedin
          </span>
          <span className="relative block h-12 w-px overflow-hidden bg-cream/15">
            <span className="absolute inset-0 origin-top animate-scroll-hint bg-amber" />
          </span>
        </motion.div>
      </section>
    </div>
  );
}
