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

const CHAPTERS: Array<{
  numeral: string;
  category: ProductCategory;
  title: string;
  subtitle: string;
  layout: "horizontal" | "showcase";
}> = [
  {
    numeral: "01",
    category: "Baklava",
    title: "Artisan Baklava",
    subtitle: "Forty hand-stretched phyllo layers, roasted Iranian pistachios & saffron honey",
    layout: "horizontal",
  },
  {
    numeral: "02",
    category: "Kunafa",
    title: "Warm Kunafa",
    subtitle: "Crisp shredded kataifi baked to order over molten Akkawi cheese",
    layout: "horizontal",
  },
  {
    numeral: "03",
    category: "Gift Boxes",
    title: "Curated Gift Boxes",
    subtitle: "Architectural brass-clasp presentation boxes packed fresh the morning of dispatch",
    layout: "showcase",
  },
];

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

  const categoryCounts: Record<"All" | ProductCategory, number> = {
    All: MENU_ITEMS.length,
    Baklava: MENU_ITEMS.filter((item) => item.category === "Baklava").length,
    Kunafa: MENU_ITEMS.filter((item) => item.category === "Kunafa").length,
    "Gift Boxes": MENU_ITEMS.filter((item) => item.category === "Gift Boxes")
      .length,
  };

  const handleAdd = (item: MenuItem) => {
    addItem(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1100);
  };

  const renderCard = (
    item: MenuItem,
    idx: number,
    variant: "horizontal" | "showcase"
  ) => {
    const added = justAddedId === item.id;

    if (variant === "horizontal") {
      return (
        <motion.article
          key={item.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{
            duration: 0.4,
            delay: Math.min(idx * 0.05, 0.2),
          }}
          className="navy-gold-card group flex flex-col overflow-hidden rounded-2xl sm:flex-row"
        >
          <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#091428] sm:aspect-auto sm:w-48 lg:w-52">
            <Image
              src={item.image}
              alt={item.name}
              fill
              loading="eager"
              sizes="(max-width: 640px) 100vw, 208px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A]/75 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-[#091326]/35" />
            <span className="absolute top-3.5 left-3.5 rounded-full border border-[#D4A847]/40 bg-[#060D1A]/88 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#F3D58D] uppercase backdrop-blur-sm">
              {item.badge}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10.5px] font-semibold tracking-[0.18em] text-[#7FB069] uppercase">
                    {item.category}
                  </span>
                  <h4 className="font-display mt-0.5 text-2xl leading-tight font-medium text-[#F6F0E4]">
                    {item.name}
                  </h4>
                </div>
                <div className="shrink-0 text-right">
                  <span className="font-display text-xl font-semibold whitespace-nowrap text-[#F3D58D]">
                    {item.priceLabel}
                  </span>
                  <p className="text-[10.5px] text-[#8F99AD]">
                    {item.unitNote}
                  </p>
                </div>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#C7C0B3]">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#D4A847]/16 pt-3">
                {item.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="rounded-md border border-[#D4A847]/16 bg-[#071122]/85 px-2 py-0.5 text-[11px] font-medium text-[#C7C0B3]"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <button
                id={`add-item-${item.id}`}
                type="button"
                onClick={() => handleAdd(item)}
                className={`flex w-full items-center justify-center gap-2 rounded-full border py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
                  added
                    ? "border-[#7FB069] bg-[#2C5230] text-[#F6F0E4] shadow-[0_0_18px_rgba(127,176,105,0.28)]"
                    : "border-[#D4A847]/40 bg-[#0B172C] text-[#F3D58D] hover:border-[#F3D58D] hover:bg-[#1A315A] hover:text-[#F6F0E4]"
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
          </div>
        </motion.article>
      );
    }

    return (
      <motion.article
        key={item.id}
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
            <span className="absolute top-4 left-4 rounded-full border border-[#D4A847]/40 bg-[#060D1A]/88 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#F3D58D] uppercase backdrop-blur-sm">
              {item.badge}
            </span>
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#7FB069] uppercase">
                  {item.category}
                </span>
                <h4 className="font-display mt-1 text-2xl leading-tight font-medium text-[#F6F0E4]">
                  {item.name}
                </h4>
              </div>
              <div className="text-right">
                <span className="font-display text-xl font-semibold whitespace-nowrap text-[#F3D58D]">
                  {item.priceLabel}
                </span>
                <p className="text-[11px] text-[#8F99AD]">{item.unitNote}</p>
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
                : "border-[#D4A847]/40 bg-[#0B172C] text-[#F3D58D] hover:border-[#F3D58D] hover:bg-[#1A315A] hover:text-[#F6F0E4]"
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
  };

  const activeChapters =
    selectedCategory === "All"
      ? CHAPTERS
      : CHAPTERS.filter((chapter) => chapter.category === selectedCategory);

  return (
    <section
      id="collection"
      className="navy-grain relative bg-[#060D1A] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading & Segmented Category Tab Dock */}
        <div className="flex flex-col justify-between gap-7 border-b border-[#D4A847]/20 pb-8 lg:flex-row lg:items-end lg:gap-6">
          <div className="max-w-2xl lg:max-w-xl">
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
            className="grid w-full shrink-0 grid-cols-2 gap-1.5 rounded-2xl border border-[#D4A847]/26 bg-[#081224]/95 p-1.5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.45)] sm:inline-flex sm:w-auto sm:flex-nowrap"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const count = categoryCounts[category];
              return (
                <button
                  key={category}
                  id={`menu-filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs font-semibold tracking-[0.09em] uppercase transition-all ${
                    isSelected ? "tab-gold-active" : "tab-gold-idle"
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 bg-[#F3D58D] shadow-[0_0_8px_rgba(243,213,141,0.9)]"
                    />
                  )}
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                      isSelected
                        ? "bg-[#D4A847]/22 text-[#F3D58D]"
                        : "bg-[#060D1A]/75 text-[#8F99AD]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused single-category bar */}
        {selectedCategory !== "All" && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4A847]/22 bg-[#0B162B]/80 px-5 py-3.5">
            <p className="text-xs font-medium tracking-wide text-[#C7C0B3]">
              Showing{" "}
              <span className="font-semibold text-[#F3D58D]">
                {categoryCounts[selectedCategory]}
              </span>{" "}
              {selectedCategory} selections
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className="text-xs font-semibold tracking-[0.14em] text-[#F3D58D] uppercase underline-offset-4 hover:underline"
            >
              View All ({categoryCounts.All}) →
            </button>
          </div>
        )}

        {/* Curated Chapters Grid */}
        <div className="mt-12 space-y-16">
          {activeChapters.map((chapter, chapterIdx) => {
            const chapterItems = MENU_ITEMS.filter(
              (item) => item.category === chapter.category
            );
            return (
              <div key={chapter.category}>
                {selectedCategory === "All" && (
                  <>
                    {chapterIdx > 0 && (
                      <div className="gold-hairline mb-12" aria-hidden="true" />
                    )}
                    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div className="flex items-start gap-4">
                        <span className="font-display text-3xl leading-none font-semibold text-[#F3D58D]/85">
                          {chapter.numeral}
                        </span>
                        <div>
                          <div className="flex items-center gap-3">
                            <h3 className="font-display text-2xl font-medium tracking-tight text-[#F6F0E4] sm:text-3xl">
                              {chapter.title}
                            </h3>
                            <span className="rounded-full border border-[#D4A847]/28 bg-[#0E1C36] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#F3D58D] uppercase">
                              {chapterItems.length}{" "}
                              {chapterItems.length === 1 ? "item" : "items"}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-[#8F99AD]">
                            {chapter.subtitle}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedCategory(chapter.category)}
                        className="self-start text-xs font-semibold tracking-[0.14em] text-[#F3D58D] uppercase underline-offset-4 hover:underline sm:self-auto"
                      >
                        Focus {chapter.category} →
                      </button>
                    </div>
                  </>
                )}

                <div
                  className={
                    chapter.layout === "horizontal"
                      ? "grid gap-6 lg:grid-cols-2"
                      : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                  }
                >
                  {chapterItems.map((item, idx) =>
                    renderCard(item, idx, chapter.layout)
                  )}
                </div>
              </div>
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
