"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Check, Gift, Plus, Sparkles } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  GIFT_BOX_HIGHLIGHTS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuItem,
  type ProductCategory,
} from "@/data/menu";
import { useOrder } from "@/context/OrderContext";

export function CollectionSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const { addItem, setIsOpen } = useOrder();
  const prefersReducedMotion = useReducedMotion();

  const giftBandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: giftProgress } = useScroll({
    target: giftBandRef,
    offset: ["start end", "end start"],
  });
  const smoothGift = useSpring(giftProgress, {
    stiffness: 95,
    damping: 25,
    mass: 0.3,
  });

  // Bidirectional exploded-to-aligned gift highlights & image parallax
  const giftImageY = useTransform(smoothGift, [0, 1], [32, -32]);
  const cardOneX = useTransform(smoothGift, [0.1, 0.48], [-28, 0]);
  const cardTwoX = useTransform(smoothGift, [0.1, 0.48], [28, 0]);
  const cardThreeX = useTransform(smoothGift, [0.1, 0.48], [-20, 0]);
  const cardOffsets = [cardOneX, cardTwoX, cardThreeX];

  const visibleItems =
    selectedCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const handleAdd = (item: MenuItem) => {
    addItem(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1100);
  };

  return (
    <section
      id="collection"
      className="navy-grain relative bg-[#060D1A] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading & Category Filter */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#D4A847]/20 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#E8C46D] uppercase">
              Signature Collection · Handcrafted Daily
            </p>
            <h2 className="font-display text-balance mt-3 text-[clamp(2.3rem,4.5vw,3.9rem)] leading-[1.0] font-medium tracking-[-0.02em] text-[#F6F0E4]">
              Curated Baklava, Warm Kunafa &{" "}
              <span className="gold-text-glow italic text-[#F3D58D]">
                Gift Boxes.
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter signature menu by category"
            className="flex flex-wrap gap-2"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  id={`menu-filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                    isSelected
                      ? "text-[#060D1A]"
                      : "border border-[#D4A847]/24 bg-[#0D1A31]/85 text-[#C7C0B3] hover:border-[#F3D58D]/60 hover:text-[#F6F0E4]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="menu-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F3D58D] via-[#D9A74A] to-[#C28D2E] shadow-[0_6px_22px_rgba(212,168,71,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => {
            const added = justAddedId === item.id;
            return (
              <motion.article
                key={item.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.2),
                }}
                className="navy-gold-card group flex flex-col justify-between overflow-hidden rounded-2xl"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#091428]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A1529]/80 via-[#0A1529]/20 to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full border border-[#D4A847]/40 bg-[#060D1A]/84 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#F3D58D] uppercase backdrop-blur-sm">
                      {item.badge}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[11px] font-semibold tracking-[0.18em] text-[#7FB069] uppercase">
                          {item.category}
                        </span>
                        <h3 className="font-display mt-1 text-2xl leading-tight font-medium text-[#F6F0E4]">
                          {item.name}
                        </h3>
                      </div>
                      <div className="text-right">
                        <span className="font-display text-xl font-semibold text-[#F3D58D] whitespace-nowrap">
                          {item.priceLabel}
                        </span>
                        <p className="text-[11px] text-[#8F99AD]">
                          {item.unitNote}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-[#C7C0B3]">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[#D4A847]/16 pt-4">
                      {item.tastingNotes.map((note) => (
                        <span
                          key={note}
                          className="rounded-md border border-[#D4A847]/16 bg-[#071122]/85 px-2.5 py-1 text-[11px] font-medium text-[#C7C0B3]"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    id={`add-item-${item.id}`}
                    type="button"
                    onClick={() => handleAdd(item)}
                    className={`flex w-full items-center justify-center gap-2 rounded-full border py-3 text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
                      added
                        ? "border-[#7FB069] bg-[#2C5230] text-[#F6F0E4] shadow-[0_0_18px_rgba(127,176,105,0.28)]"
                        : "border-[#D4A847]/40 bg-[#0B172C] text-[#F3D58D] hover:border-[#F3D58D] hover:bg-[#D4A847] hover:text-[#060D1A]"
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Added to Tasting Box</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add to Request</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Signature Gift Boxes Editorial Split Feature */}
        <div
          ref={giftBandRef}
          id="gift-boxes"
          className="mt-24 grid items-center gap-12 rounded-3xl border border-[#D4A847]/28 bg-[linear-gradient(145deg,#10203E_0%,#091326_100%)] p-6 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.78)] sm:p-10 lg:grid-cols-12 lg:p-14"
        >
          <div className="relative overflow-hidden rounded-2xl bg-[#071122] ring-1 ring-[#D4A847]/32 shadow-[0_20px_48px_rgba(0,0,0,0.65)] lg:col-span-6">
            <motion.div
              style={prefersReducedMotion ? undefined : { y: giftImageY }}
              className="relative aspect-[3/2] w-full scale-[1.06]"
            >
              <Image
                src="/images/box-luxury.webp"
                alt="Doobak Luxury Celebration Baklava Gift Box arranged on warm stone"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </div>

          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#F3D58D] uppercase">
              <Gift className="h-3.5 w-3.5" />
              <span>Bespoke Gifting & Celebrations</span>
            </div>

            <h3 className="font-display text-balance mt-3 text-3xl leading-[1.05] font-medium text-[#F6F0E4] sm:text-4xl lg:text-[2.75rem]">
              Gift Boxes Designed Like{" "}
              <span className="gold-text-glow italic text-[#F3D58D]">
                Heirloom Jewelry.
              </span>
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-[#C7C0B3] sm:text-base">
              Whether marking Eid, welcoming wedding guests, or expressing
              corporate appreciation in Dubai, each Doobak box is hand-packed
              the morning of dispatch so every diamond arrives crisp.
            </p>

            {/* Separated-to-aligned specification cards driven by scroll */}
            <div className="mt-7 space-y-3.5">
              {GIFT_BOX_HIGHLIGHTS.map((highlight, idx) => (
                <motion.div
                  key={highlight.step}
                  style={
                    prefersReducedMotion ? undefined : { x: cardOffsets[idx] }
                  }
                  className="rounded-xl border border-[#D4A847]/20 bg-[#081326]/92 px-5 py-4"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-lg font-semibold text-[#F3D58D]">
                      {highlight.step}
                    </span>
                    <h4 className="text-sm font-semibold text-[#F6F0E4]">
                      {highlight.title}
                    </h4>
                  </div>
                  <p className="mt-1 pl-7 text-xs leading-relaxed text-[#C7C0B3]">
                    {highlight.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                id="gift-box-add-luxury-btn"
                type="button"
                onClick={() => {
                  const lux = MENU_ITEMS.find(
                    (i) => i.id === "luxury-baklava-box"
                  );
                  if (lux) {
                    addItem(lux);
                    setIsOpen(true);
                  }
                }}
                className="btn-gold-foil inline-flex items-center gap-2 rounded-full border border-[#F3D58D]/50 px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#060D1A] uppercase"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#060D1A]" />
                <span>Request Luxury Box Quote</span>
              </button>
              <a
                href="#visit"
                className="text-xs font-semibold tracking-[0.14em] text-[#F3D58D] uppercase underline-offset-4 hover:underline"
              >
                Corporate & Wedding Inquiry →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
