"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { BRAND_INFO } from "@/data/brand";
import { FAQ_ITEMS, STORY_PILLARS } from "@/data/craft";

export function StorySection() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();
  const storyImageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: storyImageRef,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.35,
  });

  const imageParallax = useTransform(smoothScroll, [0, 1], [-24, 24]);

  return (
    <section
      id="story"
      className="relative bg-[#040914] py-20 text-[#F6F0E4] lg:py-28"
    >
      <div className="gold-hairline absolute top-0 inset-x-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(20,46,92,0.42),transparent_62%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Story Split */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#F3D58D] uppercase">
              Heritage & Hospitality · Since {BRAND_INFO.foundedYear}
            </p>
            <h2 className="font-display text-balance mt-4 text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.0] font-medium tracking-[-0.02em] text-[#F6F0E4]">
              Bringing the Authentic Taste of{" "}
              <span className="gold-text-glow italic text-[#F3D58D]">
                Persia to Dubai.
              </span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#C7C0B3]">
              For over two decades, Doobak has been dedicated to crafting
              authentic Persian baklava from pure ingredients and time-honored
              recipes. After earning the trust of thousands of families across
              Iran, our Dubai atelier brings warm cardamom tea, fresh Kunafa,
              and freshly baked diamond pastries together under one roof.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#8F99AD]">
              Every tray is cut by hand, brushed with clarified butter, and
              resting at the exact balance where flaky crust gives way to dense,
              fragrant emerald pistachios.
            </p>

            <div className="mt-8 flex flex-wrap gap-8 border-t border-[#D4A847]/20 pt-6">
              <div>
                <div className="font-display text-3xl font-medium text-[#F3D58D]">
                  20+ Years
                </div>
                <div className="mt-1 text-xs text-[#8F99AD]">
                  Persian Craftsmanship
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-medium text-[#F3D58D]">
                  08:00 – 01:30
                </div>
                <div className="mt-1 text-xs text-[#8F99AD]">
                  Fresh Café & Takeaway Daily
                </div>
              </div>
            </div>
          </div>

          <div
            ref={storyImageRef}
            className="relative overflow-hidden rounded-3xl border border-[#D4A847]/30 bg-[#0B162B] shadow-[0_24px_56px_rgba(0,0,0,0.7)] lg:col-span-6"
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { y: imageParallax }}
              className="relative aspect-[5/4] w-full scale-[1.06]"
            >
              <Image
                src="/images/cafe-ritual.webp"
                alt="Doobak baklava pastries paired with traditional Persian tea and porcelain"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>

        {/* 4 Numbered Craft Pillars */}
        <div className="mt-20 grid gap-6 border-t border-[#D4A847]/20 pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {STORY_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="border-t border-[#D4A847]/40 pt-5"
            >
              <span className="font-display text-2xl font-medium text-[#F3D58D]">
                {pillar.number}
              </span>
              <h3 className="mt-2 text-base font-semibold text-[#F6F0E4]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8F99AD]">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Accessible Frequently Asked Questions */}
        <div className="mt-24 grid gap-10 border-t border-[#D4A847]/20 pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#F3D58D] uppercase">
              Guest Guide
            </p>
            <h3 className="font-display mt-3 text-3xl leading-tight font-medium text-[#F6F0E4] sm:text-4xl">
              Frequently Asked Questions
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#8F99AD]">
              Freshness storage, daily Dubai boutique hours, Kunafa service, and
              corporate gifting concierge details.
            </p>
          </div>

          <div className="divide-y divide-[#D4A847]/16 lg:col-span-8">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="py-5 first:pt-0">
                  <button
                    id={`faq-toggle-${idx}`}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left focus:outline-none"
                  >
                    <span className="font-display text-xl font-medium text-[#F6F0E4] sm:text-2xl">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#F3D58D] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-sm leading-relaxed text-[#C7C0B3]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
