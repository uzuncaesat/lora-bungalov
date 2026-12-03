import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

/* Canlı alan adı bağlandığında burayı güncelleyin */
const SITE_URL = "https://lora-bungalov-sapanca.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Lora Bungalov Sapanca — Göl Manzaralı Lüks A-Frame Bungalov",
  description:
    "Sapanca'da göl manzarasına hakim, müstakil ve korunaklı, tamamen size özel lüks A-frame bungalov. Isıtmalı özel havuz, ateş çukuru, özel bahçe. WhatsApp'tan rezervasyon.",
  keywords: [
    "Lora Bungalov",
    "Sapanca bungalov",
    "Sapanca bungalov kiralama",
    "göl manzaralı bungalov",
    "ısıtmalı havuzlu bungalov",
    "müstakil bungalov Sapanca",
    "A-frame bungalov",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Lora Bungalov Sapanca",
    title: "Lora Bungalov Sapanca — Göl Manzaralı Lüks A-Frame Bungalov",
    description:
      "Isıtmalı özel havuz, müstakil & korunaklı alan ve göl manzarasıyla tamamen size özel bir kaçamak.",
    images: [
      {
        url: "/assets/og.jpg",
        width: 1200,
        height: 630,
        alt: "Lora Bungalov Sapanca — gece aydınlatmalı A-frame ve özel havuz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lora Bungalov Sapanca — Göl Manzaralı Lüks A-Frame Bungalov",
    description:
      "Isıtmalı özel havuz, müstakil & korunaklı alan ve göl manzarasıyla tamamen size özel bir kaçamak.",
    images: ["/assets/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B0908",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Lora Bungalov Sapanca",
  description:
    "Sapanca'da göl manzaralı, ısıtmalı özel havuzlu, müstakil ve korunaklı, tamamen size özel lüks A-frame bungalov.",
  url: SITE_URL,
  image: `${SITE_URL}/assets/og.jpg`,
  telephone: "+905438168191",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sapanca",
    addressRegion: "Sakarya",
    addressCountry: "TR",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Isıtmalı özel havuz" },
    { "@type": "LocationFeatureSpecification", name: "Göl manzarası" },
    { "@type": "LocationFeatureSpecification", name: "Müstakil & korunaklı" },
    { "@type": "LocationFeatureSpecification", name: "Özel bahçe" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="bg-night font-sans text-cream">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
