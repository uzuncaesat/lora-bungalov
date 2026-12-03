import { LOCATION_LABEL, MAPS_EMBED_URL, MAPS_URL } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { IconArrowUpRight, IconPin } from "./icons";

const NEARBY = [
  { place: "Sapanca Gölü kıyısı", time: "Dakikalar içinde" },
  { place: "Maşukiye & Kartepe", time: "Kısa bir sürüş" },
  { place: "İstanbul", time: "≈ 1,5 saat" },
];

export default function Location() {
  return (
    <section id="konum" className="scroll-mt-24 py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <SectionHead
            numeral="V."
            eyebrow="Konum"
            title={
              <>
                Şehre yakın,{" "}
                <em className="font-light italic text-amber-bright">
                  dünyadan uzak.
                </em>
              </>
            }
            lead="Lora Bungalov, Sapanca'nın gölü gören sırtlarında; kalabalıktan uzak ama her şeye şaşırtıcı derecede yakın."
          />

          <Reveal delay={0.15}>
            <ul className="mt-10 max-w-md divide-y divide-cream/10 border-y border-cream/10">
              {NEARBY.map((item) => (
                <li
                  key={item.place}
                  className="flex items-baseline justify-between gap-6 py-4"
                >
                  <span className="text-base text-cream">{item.place}</span>
                  <span className="shrink-0 text-sm text-sand">
                    {item.time}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-amber px-8 text-sm font-semibold tracking-wide text-night transition-colors duration-200 hover:bg-amber-bright"
              >
                <IconPin className="h-4 w-4" />
                Yol Tarifi Al
                <IconArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-xs tracking-[0.18em] text-sand">
                {LOCATION_LABEL}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={36}>
          <div className="relative overflow-hidden rounded-[4px] border border-cream/10 bg-coal">
            <iframe
              src={MAPS_EMBED_URL}
              title="Lora Bungalov Sapanca konumu — Google Haritalar"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="map-dark aspect-[4/3] w-full border-0"
            />
            {/* Kenar vinyeti: haritayı sahneye oturtur */}
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(11,9,8,0.55)]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
