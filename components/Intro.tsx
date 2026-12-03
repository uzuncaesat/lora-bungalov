import Image from "next/image";
import { INTRO_PHOTOS } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const STATS = [
  { value: "4 Mevsim", label: "Isıtmalı özel havuz" },
  { value: "%100", label: "Size özel kullanım" },
  { value: "A-frame", label: "Müstakil ahşap tasarım" },
  { value: "Göl", label: "Sapanca manzarası" },
];

export default function Intro() {
  const { main, lake } = INTRO_PHOTOS;

  return (
    <section id="villa" className="relative scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Metin sütunu */}
        <div className="lg:col-span-7">
          <SectionHead
            numeral="I."
            eyebrow="Tanıtım"
            title={
              <>
                Gözlerden uzak,{" "}
                <em className="font-light italic text-amber-bright">
                  yalnızca size özel
                </em>{" "}
                bir kaçamak.
              </>
            }
          />

          <div className="mt-10 max-w-xl space-y-6 text-base leading-[1.85] text-sand md:text-lg">
            <Reveal delay={0.05}>
              <p>
                Sapanca&apos;nın göl manzarasına hakim, doğanın kalbinde saklı
                bir A-frame… Lora Bungalov&apos;da gün, kuş sesleri ve yeşilin
                arasından süzülen ilk ışıkla başlar; akşam, ısıtmalı havuzdan
                yükselen buhar ve ateş çukurunun sıcak ışığıyla biter.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Burada resepsiyon yok, komşu bungalov yok, ortak alan yok.
                Kapıdan girdiğiniz anda bungalov; bahçesi, havuzu, şezlongları
                ve manzarasıyla tamamen sizindir. Müstakil ve korunaklı: mahremiyet
                bir ayrıcalık değil, evin ta kendisidir.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                Doğayla iç içe, ama konfordan ödün vermeden: akşamları buharı
                tüten sıcak havuz, gündüzleri gölgeli şezlonglar, her mevsim
                ahşabın sakinleştiren kokusu. Şehre yakın, kalabalığa uzak —
                İstanbul&apos;dan yalnızca kısa bir sürüş, gündelik hayattan ise
                çok daha ötede.
              </p>
            </Reveal>
          </div>

          {/* İstatistik şeridi */}
          <Reveal delay={0.2}>
            <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-cream/10 pt-10 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dd className="font-display text-3xl font-light text-cream md:text-4xl">
                    {stat.value}
                  </dd>
                  <dt className="mt-2 text-[11px] font-medium uppercase tracking-wide2 text-sand">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Görsel sütunu — bindirmeli editoryal yerleşim */}
        <div className="relative lg:col-span-5">
          <Reveal className="relative" y={40}>
            <div className="relative overflow-hidden rounded-[4px]">
              <Image
                src={main.src}
                alt={main.alt}
                width={main.width}
                height={main.height}
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="h-auto w-full object-cover"
              />
            </div>
            {/* Çerçeve dekoru */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[4px] border border-cream/10 lg:-inset-6"
            />
          </Reveal>

          <Reveal
            delay={0.2}
            y={48}
            className="relative z-10 -mt-20 ml-auto hidden w-3/5 sm:block lg:-mt-28"
          >
            <div className="overflow-hidden rounded-[4px] border-4 border-night shadow-2xl shadow-black/50">
              <Image
                src={lake.src}
                alt={lake.alt}
                width={lake.width}
                height={lake.height}
                sizes="(min-width: 1024px) 22vw, 55vw"
                className="h-auto w-full object-cover"
              />
            </div>
            <p className="mt-3 text-right font-display text-sm font-light italic text-sand">
              Sapanca göl manzarası
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
