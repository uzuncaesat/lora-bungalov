import Image from "next/image";
import { WHATSAPP_URL } from "@/lib/site";
import Reveal from "./Reveal";
import { IconWhatsApp } from "./icons";

export default function Reserve() {
  return (
    <section
      id="rezervasyon"
      className="relative isolate scroll-mt-24 overflow-hidden py-28 md:py-44"
    >
      {/* Arka plan: havadan gece çekimi */}
      <Image
        src="/assets/reserve-bg.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        loading="lazy"
        className="-z-20 object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-night via-night/70 to-night" />

      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <Reveal>
          <p className="flex items-center justify-center gap-4 text-[11px] font-semibold uppercase tracking-eyebrow text-amber">
            <span aria-hidden="true" className="h-px w-10 bg-amber/40" />
            Rezervasyon
            <span aria-hidden="true" className="h-px w-10 bg-amber/40" />
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-6 font-display text-4xl font-light leading-[1.1] tracking-tight text-cream md:text-6xl">
            Takviminizdeki o boşluk,{" "}
            <em className="font-light italic text-amber-bright">
              burayı bekliyor.
            </em>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-sand md:text-lg">
            Müsaitlik, fiyat ve tüm sorularınız için WhatsApp&apos;tan yazın;
            planlamayı birlikte yapalım. Villa yalnızca size açılır —
            tarihiniz netleşmeden sormaktan çekinmeyin.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex min-h-[60px] items-center gap-3 rounded-full bg-amber px-10 text-base font-semibold tracking-wide text-night shadow-[0_0_70px_-15px_rgba(226,154,77,0.6)] transition-all duration-200 hover:bg-amber-bright hover:shadow-[0_0_80px_-10px_rgba(242,179,107,0.7)] md:text-lg"
          >
            <IconWhatsApp className="h-5 w-5" />
            WhatsApp&apos;tan Rezervasyon Yap
          </a>
        </Reveal>

        <Reveal delay={0.4}>
          <p className="mt-6 text-xs tracking-wide2 text-sand/80">
            Mesajlar genellikle kısa sürede yanıtlanır
          </p>
        </Reveal>
      </div>
    </section>
  );
}
