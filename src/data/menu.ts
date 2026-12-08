/**
 * Doobak Signature Collection & Gift Boxes
 *
 * LIVE FROM doobak.ae/menu/:
 * - Product titles, categories (Baklava, Kunafa, Gift Boxes), and AED 8.50 single-piece pricing
 * - "Price on request" designation for curated Gift Boxes
 * - Official product photography saved locally under /public/images/
 *
 * EDITORIAL / PLACEHOLDER NOTES:
 * - Extended tasting notes & portion sub-labels are editorial enhancements for this showcase and can be refined directly below.
 */

export type ProductCategory = "Baklava" | "Kunafa" | "Gift Boxes";

export interface MenuItem {
  id: string;
  name: string;
  category: ProductCategory;
  badge: string;
  priceLabel: string;
  unitPrice: number | null;
  unitNote: string;
  description: string;
  tastingNotes: string[];
  image: string;
  sourceNote: "live" | "editorial";
}

export const MENU_CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Baklava",
  "Kunafa",
  "Gift Boxes",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "classic-pistachio-baklava",
    name: "Classic Pistachio Baklava",
    category: "Baklava",
    badge: "Best Seller",
    priceLabel: "AED 8.50",
    unitPrice: 8.5,
    unitNote: "Per handcrafted piece",
    description:
      "Crisp golden pastry layered with first-harvest Iranian pistachios and delicately balanced rose-saffron syrup.",
    tastingNotes: ["Toasted Pistachio", "Clarified Butter", "Cardamom Mist"],
    image: "/images/menu-pistachio.webp",
    sourceNote: "live",
  },
  {
    id: "chocolate-pistachio-baklava",
    name: "Chocolate Pistachio Baklava",
    category: "Baklava",
    badge: "Customer Favorite",
    priceLabel: "AED 8.50",
    unitPrice: 8.5,
    unitNote: "Per handcrafted piece",
    description:
      "A rich modern interpretation pairing dark cocoa-infused phyllo sheets with roasted emerald pistachios and dark cacao drizzle.",
    tastingNotes: ["Dark Cacao", "Emerald Pistachio", "Velvet Ganache"],
    image: "/images/menu-chocolate.webp",
    sourceNote: "live",
  },
  {
    id: "lotus-caramel-baklava",
    name: "Lotus Baklava",
    category: "Baklava",
    badge: "Modern Signature",
    priceLabel: "AED 8.50",
    unitPrice: 8.5,
    unitNote: "Per handcrafted piece",
    description:
      "Flaky honey-kissed pastry filled with spiced caramelized biscuit cream and crowned with toasted Lotus crumble.",
    tastingNotes: ["Spiced Caramel", "Crisp Biscuit", "Warm Cinnamon"],
    image: "/images/menu-lotus.webp",
    sourceNote: "live",
  },
  {
    id: "havuc-dilimi-baklava",
    name: "Havuç Dilimi & Cream Baklava",
    category: "Baklava",
    badge: "Chef's Specialty",
    priceLabel: "AED 8.50",
    unitPrice: 8.5,
    unitNote: "Per handcrafted slice",
    description:
      "Generous triangular diamond baklava split open with clotted pistachio cream and dusted with crushed emerald kernels.",
    tastingNotes: ["Clotted Cream", "Shattered Phyllo", "Wildflower Honey"],
    image: "/images/menu-havuc.webp",
    sourceNote: "editorial",
  },
  {
    id: "classic-cheese-kunafa",
    name: "Classic Cheese Kunafa",
    category: "Kunafa",
    badge: "Served Warm",
    priceLabel: "AED 8.50",
    unitPrice: 8.5,
    unitNote: "Single tasting portion",
    description:
      "Golden crisp shredded kataifi baked to order over a molten sweet Akkawi cheese center and finished with pistachio.",
    tastingNotes: ["Warm Pull Cheese", "Crisp Kataifi", "Blossom Syrup"],
    image: "/images/menu-cheese-kunafa.webp",
    sourceNote: "live",
  },
  {
    id: "pistachio-kunafa",
    name: "Roasted Pistachio Kunafa",
    category: "Kunafa",
    badge: "Kunafa Favorite",
    priceLabel: "AED 8.50",
    unitPrice: 8.5,
    unitNote: "Single tasting portion",
    description:
      "Creamy cheese kunafa generously crowned with fragrant emerald pistachio crumble and delicate saffron syrup.",
    tastingNotes: ["Crushed Pistachio", "Sweet Cream Cheese", "Golden Crust"],
    image: "/images/menu-pistachio-kunafa.webp",
    sourceNote: "live",
  },
  {
    id: "mixed-baklava-box",
    name: "Mixed Baklava Box",
    category: "Gift Boxes",
    badge: "Perfect Gift",
    priceLabel: "Price on request",
    unitPrice: null,
    unitNote: "Curated 500g / 1kg selection",
    description:
      "An artisanal assortment pairing Classic Pistachio, Chocolate Cacao, Lotus Caramel, and Walnut classics in our matte gift box.",
    tastingNotes: ["Four Signature Flavors", "Same-Day Fresh", "Custom Note Card"],
    image: "/images/box-mixed.webp",
    sourceNote: "live",
  },
  {
    id: "premium-baklava-box",
    name: "Premium Brass-Clasp Box",
    category: "Gift Boxes",
    badge: "Customer Favorite",
    priceLabel: "Price on request",
    unitPrice: null,
    unitNote: "Celebration & family box",
    description:
      "Hand-packed rows of diamond pistachio baklava, burma pistachio rolls, and bird's nests in a keepsake gold-embossed box.",
    tastingNotes: ["Assorted Cuts", "Brass Clasp Keepsake", "Ribbon Wrapped"],
    image: "/images/box-premium.webp",
    sourceNote: "live",
  },
  {
    id: "luxury-baklava-box",
    name: "Luxury Presentation Box",
    category: "Gift Boxes",
    badge: "Luxury Collection",
    priceLabel: "Price on request",
    unitPrice: null,
    unitNote: "Corporate & prestigious gifting",
    description:
      "Our grandest presentation tray arranged for Eid, weddings, and VIP corporate hospitality across Dubai and the UAE.",
    tastingNotes: ["VIP Curation", "Bulk Custom Branding", "Dedicated Concierge"],
    image: "/images/box-luxury.webp",
    sourceNote: "live",
  },
];

export const GIFT_BOX_HIGHLIGHTS = [
  {
    step: "01",
    title: "Architectural Keepsake Packaging",
    detail: "Matte linen-textured gift boxes finished with custom brass clasps and olive-pistachio ribbons.",
  },
  {
    step: "02",
    title: "Hand-Packed Before Dispatch",
    detail: "Every assortment is arranged by hand the morning of delivery so phyllo stays crisp upon arrival.",
  },
  {
    step: "03",
    title: "Corporate & Wedding Concierge",
    detail: "Personalized ribbon colors, bespoke tasting inserts, and multi-address Dubai fulfillment.",
  },
] as const;
