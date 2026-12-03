"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GALLERY } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import {
  IconChevronLeft,
  IconChevronRight,
  IconClose,
  IconPlus,
} from "./icons";

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () =>
      setActive((i) =>
        i === null ? i : (i + GALLERY.length - 1) % GALLERY.length
      ),
    []
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % GALLERY.length)),
    []
  );

  /* Lightbox açıkken: klavye kontrolü + arka plan kaydırma kilidi */
  useEffect(() => {
    if (active === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, prev, next]);

  const current = active === null ? null : GALLERY[active];

  return (
    <section id="galeri" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            numeral="III."
            eyebrow="Galeri"
            title={
              <>
                Gece burada{" "}
                <em className="font-light italic text-amber-bright">
                  başka türlü
                </em>{" "}
                güzel.
              </>
            }
          />
          <Reveal delay={0.2}>
            <p className="max-w-[220px] border-l border-amber/40 pl-4 text-sm leading-relaxed text-sand">
              Çatı şeridinin ışığı, havuzun turkuazı ve ahşabın sıcaklığı —
              hepsi tek karede.
            </p>
          </Reveal>
        </div>

        {/* Masonry yerleşim */}
        <Reveal delay={0.15} className="mt-16">
          <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
            {GALLERY.map((photo, i) => (
              <li key={photo.src} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`${photo.caption} — büyüt`}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[4px]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                    loading="lazy"
                    className="h-auto w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.045]"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/75 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute bottom-4 left-4 translate-y-2 font-display text-sm font-light italic text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {photo.caption}
                  </span>
                  <span className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-cream/30 bg-night/40 opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
                    <IconPlus className="h-4 w-4 text-cream" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {current !== null && active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-night/95 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            onClick={close}
          >
            <motion.figure
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-[80svh] max-h-[80vh] w-[92vw] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="92vw"
                className="object-contain"
                priority
              />
              <figcaption className="absolute -bottom-10 left-0 right-0 text-center font-display text-sm font-light italic text-sand">
                {current.caption} · {active + 1} / {GALLERY.length}
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={close}
              aria-label="Galeriyi kapat"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-amber hover:text-amber-bright"
            >
              <IconClose className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Önceki fotoğraf"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/20 bg-night/50 text-cream transition-colors hover:border-amber hover:text-amber-bright md:left-6"
            >
              <IconChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Sonraki fotoğraf"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/20 bg-night/50 text-cream transition-colors hover:border-amber hover:text-amber-bright md:right-6"
            >
              <IconChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
