import { LOCATION_LABEL, MAPS_URL, WHATSAPP_URL } from "@/lib/site";
import { IconArrowUpRight, IconPin, IconWhatsApp } from "./icons";

const NAV = [
  { href: "#villa", label: "Villa" },
  { href: "#ozellikler", label: "Özellikler" },
  { href: "#galeri", label: "Galeri" },
  { href: "#icmekan", label: "İç Mekan" },
  { href: "#konum", label: "Konum" },
  { href: "#rezervasyon", label: "Rezervasyon" },
];

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-night">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="flex flex-wrap items-start justify-between gap-12">
          <div className="max-w-xs">
            <p className="font-display text-2xl text-cream">
              Lora{" "}
              <em className="font-light italic text-amber-bright">Bungalov</em>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-sand">
              Sapanca&apos;nın göl manzaralı sırtlarında, müstakil ve korunaklı,
              tamamen size özel A-frame bungalov.
            </p>
          </div>

          <nav aria-label="Alt menü">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3">
              {NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13px] font-medium uppercase tracking-wide2 text-sand transition-colors duration-200 hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="space-y-4">
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm text-cream transition-colors duration-200 hover:text-amber-bright"
              >
                <IconWhatsApp className="h-4 w-4 text-amber" />
                WhatsApp&apos;tan yazın
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm text-cream transition-colors duration-200 hover:text-amber-bright"
              >
                <IconPin className="h-4 w-4 text-amber" />
                Haritada görün
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 pt-6">
          <p className="text-xs text-sand/70">
            © {new Date().getFullYear()} Lora Bungalov Sapanca — Tüm hakları
            saklıdır.
          </p>
          <p className="text-xs tracking-[0.18em] text-sand/50">
            {LOCATION_LABEL}
          </p>
        </div>
      </div>
    </footer>
  );
}
