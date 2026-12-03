export const SITE_NAME = "Lora Bungalov Sapanca";

/* Rezervasyon WhatsApp hattı: +90 543 816 81 91 */
export const WHATSAPP_URL =
  "https://wa.me/905438168191?text=" +
  encodeURIComponent("Merhaba, Lora Bungalov hakkında bilgi almak istiyorum.");

/* Konum: Google Haritalar'da isimle çözümlenir (tam adres bağlanınca koordinat girilebilir) */
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Lora Bungalov Sapanca");

export const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent("Lora Bungalov Sapanca") +
  "&z=13&hl=tr&output=embed";

export const LOCATION_LABEL = "Sapanca · Sakarya";

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/* Galeri: gece çekimleri (havuz + aydınlatma) öne, ardından gündüz ve detaylar */
export const GALLERY: Photo[] = [
  {
    src: "/assets/g-01.jpg",
    width: 1080,
    height: 1080,
    alt: "Gece aydınlatmalı A-frame bungalov ve özel havuz",
    caption: "Gece, havuz ve A-frame",
  },
  {
    src: "/assets/g-04.jpg",
    width: 1280,
    height: 1600,
    alt: "Gece havuz başı, palmiye ve sıcak aydınlatma",
    caption: "Havuz başı, gece",
  },
  {
    src: "/assets/g-02.jpg",
    width: 900,
    height: 1600,
    alt: "Bahçede ateş çukuru ve gece ambiyansı",
    caption: "Ateş çukuru, gece",
  },
  {
    src: "/assets/g-06.jpg",
    width: 1280,
    height: 1600,
    alt: "Camlı A-frame cephe ve aydınlatmalı havuz, gece",
    caption: "Camlı cephe, gece",
  },
  {
    src: "/assets/g-03.jpg",
    width: 640,
    height: 1136,
    alt: "Buharı tüten ısıtmalı havuz ve A-frame bungalov",
    caption: "Buharı tüten havuz",
  },
  {
    src: "/assets/g-05.jpg",
    width: 853,
    height: 1067,
    alt: "Havuz kenarında şezlong ve pergola, gece",
    caption: "Şezlong & pergola",
  },
  {
    src: "/assets/g-07.jpg",
    width: 1284,
    height: 1600,
    alt: "Gece ışıltısıyla A-frame bungalov ve havuz",
    caption: "Villa, gece ışıltısı",
  },
  {
    src: "/assets/g-10.jpg",
    width: 900,
    height: 1600,
    alt: "Gündüz havuz, yeşil bahçe ve oturma alanı",
    caption: "Havuz ve bahçe, gündüz",
  },
  {
    src: "/assets/g-11.jpg",
    width: 720,
    height: 1280,
    alt: "Gündüz havuz başı, şezlonglar ve A-frame bungalov",
    caption: "Havuz başı, gündüz",
  },
  {
    src: "/assets/g-12.jpg",
    width: 900,
    height: 1600,
    alt: "Berrak havuz suyu ve bahçe detayı",
    caption: "Havuz detayı",
  },
  {
    src: "/assets/g-08.jpg",
    width: 900,
    height: 1600,
    alt: "Ahşap duvarda Lora Bungalov tabelası ve aydınlatma",
    caption: "Lora Bungalov",
  },
  {
    src: "/assets/g-09.jpg",
    width: 900,
    height: 1600,
    alt: "Aydınlatmalı taş bahçe patikası ve yeşillik",
    caption: "Bahçe patikası",
  },
];

export const INTERIOR_PHOTOS = {
  living: {
    src: "/assets/int-living.jpg",
    width: 1280,
    height: 1600,
    alt: "A-frame çatı katı oturma alanı, ahşap tavan ve sıcak aydınlatma",
  },
  loft: {
    src: "/assets/int-loft.jpg",
    width: 1280,
    height: 1600,
    alt: "Çatı katı yatak alanı, eğimli ahşap A-frame tavan",
  },
  detail: {
    src: "/assets/int-detail.jpg",
    width: 1280,
    height: 1600,
    alt: "Ahşap iç mekan detayı ve dinlenme köşesi",
  },
} as const;

export const INTRO_PHOTOS = {
  main: {
    src: "/assets/intro-main.jpg",
    width: 1281,
    height: 1600,
    alt: "Lora Bungalov'un gece görünümü, aydınlatılmış A-frame ve havuz",
  },
  lake: {
    src: "/assets/intro-lake.jpg",
    width: 900,
    height: 1600,
    alt: "Tepeden Sapanca Gölü manzarası",
  },
} as const;
