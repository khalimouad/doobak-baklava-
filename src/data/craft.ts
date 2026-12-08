/**
 * Craft Choreography Layers, Heritage Pillars & FAQs
 *
 * Adapted from live doobak.ae copy with editorial craft specifications.
 */

export interface CraftLayerSpec {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  detail: string;
  metric: string;
}

export const CRAFT_LAYERS: CraftLayerSpec[] = [
  {
    id: "phyllo",
    number: "01",
    title: "Forty-Sheet Phyllo Lattice",
    subtitle: "Hand-stretched dough & clarified butter",
    detail:
      "Translucent sheets are brushed individually with pure clarified butter so steam lifts every crisp micro-layer in the oven.",
    metric: "0.2 mm sheet thickness",
  },
  {
    id: "pistachio",
    number: "02",
    title: "First-Harvest Iranian Pistachios",
    subtitle: "Coarse-crushed emerald kernels",
    detail:
      "Selected for vivid natural chlorophyll color, sweet nut oils, and clean crunch—folded between warm pastry with green cardamom.",
    metric: "48% nut-to-pastry ratio",
  },
  {
    id: "syrup",
    number: "03",
    title: "Saffron & Rosewater Honey",
    subtitle: "Small-batch copper kettle reduction",
    detail:
      "Warm Persian saffron threads and Damask rosewater steeped in pure honey, poured at exact temperature for satin shine without sogginess.",
    metric: "Poured at 68°C",
  },
  {
    id: "finish",
    number: "04",
    title: "The Hammered Brass Crown",
    subtitle: "Rested & finished to order",
    detail:
      "Every rolled walnut-chocolate-pistachio crown rests until flavors harmonize inside our signature hammered Persian presentation dish.",
    metric: "24 hr flavor peak",
  },
];

export const STORY_PILLARS = [
  {
    number: "01",
    title: "Freshly Crafted Every Day",
    description:
      "Every batch of baklava is handcrafted daily in our Dubai kitchen to preserve crisp, flaky pastry texture from the first bite to the last.",
  },
  {
    number: "02",
    title: "Luxury Gift Collection",
    description:
      "Elegantly packaged keepsake boxes designed for family celebrations, Eid gatherings, weddings, and corporate gifting across the UAE.",
  },
  {
    number: "03",
    title: "Persian Tea & Café Ritual",
    description:
      "Settle in with freshly brewed cardamom Persian tea, specialty espresso, and warm Kunafa straight from the pan in our welcoming café.",
  },
  {
    number: "04",
    title: "Crafted Since 1994",
    description:
      "Born over two decades ago in Iran and trusted by thousands of dessert lovers, bringing genuine Persian hospitality to Dubai.",
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long does Doobak Baklava stay fresh?",
    answer:
      "Our baklava is handcrafted daily without heavy preservatives and stays deliciously crisp for up to 7–10 days when kept sealed in a cool, dry place away from direct heat. We always recommend enjoying it as fresh as possible.",
  },
  {
    question: "Do you offer curated gift boxes for events and gifting?",
    answer:
      "Yes. We craft Mixed, Premium Brass-Clasp, and Luxury Gift Boxes in multiple weights, thoughtfully packaged for family visits, Eid gifting, weddings, and corporate occasions.",
  },
  {
    question: "Do you serve freshly made Kunafa?",
    answer:
      "Yes. Our Kunafa—including Classic Cheese, Roasted Pistachio, Lotus, and Cream—is baked fresh and served warm so the kataifi threads remain golden and crisp.",
  },
  {
    question: "Do you offer both dine-in café seating and takeaway?",
    answer:
      "Absolutely. Visit our Dubai boutique daily from 08:00 AM until 01:30 AM to enjoy pastries alongside Persian tea and coffee, or build an order request for pickup and delivery.",
  },
  {
    question: "Where is Doobak located in Dubai?",
    answer:
      "Our Dubai storefront serves guests in Jumeirah Village Circle (JVC) daily until 01:30 AM (note: our live site also references JLT in one FAQ—call or WhatsApp +971 58 873 7095 for instant Google Maps pin and valet guidance).",
  },
  {
    question: "Can I place large wedding or corporate orders?",
    answer:
      "Yes. We prepare bespoke bulk and corporate orders with tailored assortments, personalized ribbons, and scheduled Dubai delivery. Reach out via the inquiry form below or directly on WhatsApp.",
  },
];
