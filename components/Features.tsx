import type { ComponentType, SVGProps } from "react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import {
  IconFire,
  IconFrame,
  IconGarden,
  IconGuests,
  IconKey,
  IconLake,
  IconPoolHeat,
  IconWaterfall,
} from "./icons";

type Feature = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  desc: string;
};

const FEATURES: Feature[] = [
  {
    icon: IconLake,
    title: "Göl Manzarası",
    desc: "Sapanca Gölü'ne hakim, ufka açılan eşsiz bir manzara.",
  },
  {
    icon: IconPoolHeat,
    title: "Isıtmalı Özel Havuz",
    desc: "Dört mevsim sıcak su; size özel, kesintisiz havuz keyfi.",
  },
  {
    icon: IconKey,
    title: "Müstakil & Korunaklı",
    desc: "Etrafı çevrili, tamamen bağımsız ve mahrem bir alan.",
  },
  {
    icon: IconGuests,
    title: "Size Özel Kullanım",
    desc: "Başka misafir yok; bungalov baştan sona yalnızca sizin.",
  },
  {
    icon: IconGarden,
    title: "Özel Bahçe & Şezlong",
    desc: "Yeşil bahçe, şezlonglar ve gölgeli dinlenme alanı.",
  },
  {
    icon: IconFire,
    title: "Ateş Çukuru & Gece Ambiyansı",
    desc: "Ateş çukuru ve sıcak aydınlatmayla uzun akşamlar.",
  },
  {
    icon: IconFrame,
    title: "A-frame Mimari",
    desc: "Çarpıcı üçgen ahşap tasarım, doğayla uyum içinde.",
  },
  {
    icon: IconWaterfall,
    title: "Doğayla İç İçe",
    desc: "Yeşilin içinde, şehrin gürültüsünden uzak bir kaçamak.",
  },
];

export default function Features() {
  return (
    <section id="ozellikler" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead
          numeral="II."
          eyebrow="Özellikler"
          title={
            <>
              Konforun{" "}
              <em className="font-light italic text-amber-bright">sessiz</em>{" "}
              detayları.
            </>
          }
          lead="Lüks; gösterişte değil, iyi düşünülmüş ayrıntılarda saklı. Lora Bungalov'un her köşesi, kendinizi evinizden de rahat hissetmeniz için tasarlandı."
        />

        <Reveal delay={0.15} className="mt-16">
          <ul className="grid gap-px overflow-hidden rounded-[4px] border border-cream/10 bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, i) => (
              <li
                key={feature.title}
                className="group bg-night p-7 transition-colors duration-300 hover:bg-coal md:p-8"
              >
                <div className="flex items-start justify-between">
                  <feature.icon className="h-7 w-7 text-amber transition-colors duration-300 group-hover:text-amber-bright" />
                  <span className="font-display text-sm font-light italic text-sand/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-base font-semibold text-cream">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sand">
                  {feature.desc}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
