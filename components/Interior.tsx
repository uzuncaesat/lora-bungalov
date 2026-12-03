import Image from "next/image";
import { INTERIOR_PHOTOS } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Interior() {
  const { living, loft, detail } = INTERIOR_PHOTOS;

  return (
    <section
      id="icmekan"
      className="scroll-mt-24 border-y border-cream/10 bg-coal/60 py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead
          numeral="IV."
          eyebrow="İç Mekan"
          title={
            <>
              İçerisi de dışarısı kadar{" "}
              <em className="font-light italic text-amber-bright">özel.</em>
            </>
          }
          lead="Kapı kapandığında sizi ahşabın sıcaklığı karşılar. A-frame çatının eğimi altında, sıcak aydınlatma ve doğal dokularla tasarlanmış dingin bir iç mekan."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-12 md:gap-5">
          {/* Büyük kare: oturma alanı */}
          <Reveal className="md:col-span-7" y={36}>
            <figure className="group relative overflow-hidden rounded-[4px]">
              <Image
                src={living.src}
                alt={living.alt}
                width={living.width}
                height={living.height}
                sizes="(min-width: 768px) 55vw, 92vw"
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.03]"
              />
              <figcaption className="absolute bottom-5 left-5 font-display text-sm font-light italic text-cream/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.7)]">
                A-frame çatı katı — ahşabın sıcaklığı
              </figcaption>
            </figure>
          </Reveal>

          {/* Sağ sütun: yatak alanı */}
          <div className="md:col-span-5">
            <Reveal delay={0.12} y={36}>
              <figure className="group relative h-full overflow-hidden rounded-[4px]">
                <Image
                  src={loft.src}
                  alt={loft.alt}
                  width={loft.width}
                  height={loft.height}
                  sizes="(min-width: 768px) 38vw, 92vw"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.03]"
                />
                <figcaption className="absolute bottom-5 left-5 font-display text-sm font-light italic text-cream/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.7)]">
                  Çatı katı yatak alanı
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* Alıntı + detay görseli */}
        <div className="mt-16 grid items-center gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-7" delay={0.05}>
            <blockquote className="max-w-xl">
              <p className="font-display text-2xl font-light leading-snug text-cream md:text-[2rem]">
                &ldquo;Çatının eğimi altında, ahşap kokusuyla uyanmak ve
                pencereden{" "}
                <em className="italic text-amber-bright">yeşile bakmak</em>…&rdquo;
              </p>
              <p className="mt-6 text-base leading-relaxed text-sand">
                A-frame çatının altındaki iç mekan, bungalovun en sakin
                köşesidir: doğal ahşap dokular, sıcak aydınlatma ve dinlenmek
                için tasarlanmış rahat bir atmosfer. Dışarıda havuz ve bahçe,
                içeride ev sıcaklığı sürer.
              </p>
            </blockquote>
          </Reveal>
          <Reveal className="md:col-span-5" delay={0.15} y={36}>
            <figure className="overflow-hidden rounded-[4px] border border-cream/10">
              <Image
                src={detail.src}
                alt={detail.alt}
                width={detail.width}
                height={detail.height}
                sizes="(min-width: 768px) 38vw, 92vw"
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
