/**
 * Doobak Brand Identity & Contact Data
 *
 * LIVE FROM doobak.ae:
 * - Brand name, "Since 1994" & 20+ years Persian craft positioning
 * - Phone (+971 58 873 7095), Email (info@doobak.ae), Daily Hours (08:00 AM - 01:30 AM)
 * - Footer location: Jumeirah Village Circle (JVC), Dubai
 *
 * NEEDS OWNER CONFIRMATION:
 * - Live doobak.ae lists JVC in the footer and JLT in the FAQ. Both are surfaced transparently so you can confirm the canonical flagship address.
 * - Social media handles below link to platform entry points until official @doobak handles are confirmed.
 */

export interface HeritageMetric {
  value: string;
  label: string;
  detail: string;
  sourceNote: "live" | "editorial";
}

export const BRAND_INFO = {
  name: "Doobak",
  fullName: "Doobak Baklava",
  tagline: "Artisan Persian Baklava & Sweets",
  foundedYear: "1994",
  city: "Dubai",
  // Live from doobak.ae footer; FAQ on doobak.ae also mentions JLT Dubai — confirm flagship cluster before launch
  addressPrimary: "Jumeirah Village Circle (JVC), Dubai, UAE",
  addressFaqNote: "JVC & JLT Flagship Inquiry · Dubai, UAE",
  hours: "08:00 AM – 01:30 AM",
  hoursNote: "Open Every Day",
  email: "info@doobak.ae",
  phoneDisplay: "+971 58 873 7095",
  phoneHref: "tel:+971588737095",
  whatsappNumber: "971588737095",
  whatsappBaseUrl: "https://wa.me/971588737095",
  liveDomain: "https://doobak.ae/",
  rating: "4.9",
  ratingSubtitle: "Guest Rating in Dubai",
};

export const NAV_LINKS = [
  { label: "The Craft", href: "#craft-assembly" },
  { label: "Collection", href: "#collection" },
  { label: "Gift Boxes", href: "#gift-boxes" },
  { label: "Our Story", href: "#story" },
  { label: "Visit", href: "#visit" },
] as const;

export const HERITAGE_METRICS: HeritageMetric[] = [
  {
    value: "Since 1994",
    label: "Persian Patisserie Heritage",
    detail: "Over two decades of artisanal recipes carried from Iran to Dubai.",
    sourceNote: "live",
  },
  {
    value: "40 Layers",
    label: "Hand-Stretched Phyllo",
    detail: "Paper-thin sheets brushed lightly with pure clarified butter.",
    sourceNote: "editorial",
  },
  {
    value: "100%",
    label: "Emerald Iranian Pistachios",
    detail: "First-harvest kernels crushed fresh for color, aroma, and snap.",
    sourceNote: "editorial",
  },
  {
    value: "4.9 ★",
    label: "Dubai Guest Rating",
    detail: "Freshly crafted before dawn for dine-in, takeaway, and gifting.",
    sourceNote: "live",
  },
];

export const HERO_TASTING_NOTES = [
  {
    index: "01",
    title: "Forty Featherlight Sheets",
    body: "Stretched whisper-thin and baked until golden-amber so every bite shatters cleanly without heaviness.",
  },
  {
    index: "02",
    title: "Emerald Iranian Pistachios",
    body: "Richly packed centers of freshly crushed roasted pistachios balanced with aromatic green cardamom.",
  },
  {
    index: "03",
    title: "Saffron & Rosewater Glaze",
    body: "Infused in small copper kettles and poured warm to kiss the crust without drowning the crispness.",
  },
  {
    index: "04",
    title: "Crafted Fresh Before Dawn",
    body: "Every batch at our Dubai atelier is baked daily for dine-in tea pairings, celebrations, and gift boxes.",
  },
] as const;

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com", isPlaceholder: true },
  { label: "WhatsApp", href: "https://wa.me/971588737095", isPlaceholder: false },
  { label: "Facebook", href: "https://facebook.com", isPlaceholder: true },
] as const;
