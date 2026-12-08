"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, Star } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  BRAND_INFO,
  HERITAGE_METRICS,
  HERO_TASTING_NOTES,
} from "@/data/brand";

export function HeroShowcase() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
  });

  // Primary oversized baklava platter: horizontal/diagonal slide, rotation, and scale
  const platterX = useTransform(
    smoothProgress,
    [0, 0.45, 0.88, 1],
    isDesktop
      ? ["19vw", "2vw", "-23vw", "-23vw"]
      : ["6vw", "-6vw", "-10vw", "-10vw"]
  );
  const platterY = useTransform(
    smoothProgress,
    [0, 0.45, 0.88, 1],
    isDesktop
      ? ["-2vh", "6vh", "2vh", "2vh"]
      : ["24vh", "30vh", "27vh", "27vh"]
  );
  const platterRotate = useTransform(
    smoothProgress,
    [0, 0.5, 0.92, 1],
    [-14, 8, 28, 30]
  );
  const platterScale = useTransform(
    smoothProgress,
    [0, 0.48, 0.9, 1],
    isDesktop ? [0.98, 1.13, 1.05, 1.03] : [0.92, 1.0, 0.94, 0.92]
  );

  // Ground shadow offsets subtly below platter for physical depth
  const shadowX = useTransform(
    smoothProgress,
    [0, 0.45, 0.88, 1],
    isDesktop
      ? ["20vw", "3vw", "-22vw", "-22vw"]
      : ["6vw", "-5vw", "-9vw", "-9vw"]
  );
  const shadowScaleX = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 1.08, 0.96]);

  // Foreground pistachio depth parallax
  const pistachioY = useTransform(smoothProgress, [0, 1], [-18, -155]);
  const pistachioX = useTransform(
    smoothProgress,
    [0, 1],
    isDesktop ? [28, -90] : [10, -28]
  );
  const pistachioRotate = useTransform(smoothProgress, [0, 1], [-8, 18]);

  // Subtle background editorial watermark gliding opposite to the baklava platter
  const watermarkX = useTransform(smoothProgress, [0, 1], ["-12%", "14%"]);

  // Stage 1 (Hero headline & CTA) exits gently while Stage 2 (Heritage showcase) enters
  const stageOneOpacity = useTransform(smoothProgress, [0, 0.24, 0.42], [1, 0.92, 0]);
  const stageOneY = useTransform(smoothProgress, [0, 0.42], [0, -56]);
  const stageOnePointer = useTransform(smoothProgress, (v) =>
    v > 0.34 ? "none" : "auto"
  );

  const stageTwoOpacity = useTransform(smoothProgress, [0.36, 0.58, 0.95], [0, 1, 1]);
  const stageTwoY = useTransform(smoothProgress, [0.36, 0.62], [52, 0]);
  const stageTwoPointer = useTransform(smoothProgress, (v) =>
    v < 0.42 ? "none" : "auto"
  );
  const cueOpacity = useTransform(smoothProgress, [0, 0.14], [1, 0]);
  const pistachioOpacity = useTransform(smoothProgress, [0, 0.22, 0.38], [0.9, 0.5, 0]);

  if (prefersReducedMotion) {
    return (
      <section
        id="hero"
        className="paper-grain relative bg-[#FBF6EE] pt-28 pb-20 lg:pt-36 lg:pb-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.26em] text-[#A86D18] uppercase">
                Artisan Persian Patisserie · Dubai · Since {BRAND_INFO.foundedYear}
              </p>
              <h1 className="font-display text-balance mt-5 text-[clamp(3.1rem,6.5vw,5.8rem)] leading-[0.95] font-medium tracking-[-0.025em] text-[#1E1712]">
                Forty Layers of Golden Persian Craft.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4A3B30] sm:text-lg">
                Hand-stretched phyllo, toasted emerald Iranian pistachios, and
                warm saffron-rose syrup—baked fresh before dawn in Dubai for
                everyday rituals and unforgettable gifting.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#1E1712] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FBF6EE] transition-colors hover:bg-[#31241B]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-4 w-4 text-[#E5B55C]" />
                </a>
                <a
                  href="#craft-assembly"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C88A2E]/45 bg-[#F4EBDD] px-6 py-3.5 text-sm font-semibold text-[#1E1712] transition-colors hover:border-[#A86D18]"
                >
                  <span>Explore the Craft</span>
                  <ArrowDownRight className="h-4 w-4 text-[#A86D18]" />
                </a>
              </div>
            </div>

            <div className="relative flex justify-center lg:col-span-6">
              <Image
                src="/images/hero-platter.webp"
                alt="Signature hammered brass platter of Doobak artisan Persian pistachio baklava"
                width={1100}
                height={939}
                priority
                className="h-auto w-full max-w-[560px] drop-shadow-[0_28px_42px_rgba(30,23,18,0.22)]"
              />
            </div>
          </div>

          <div className="mt-20 grid gap-10 border-t border-[#DFD2BE] pt-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#4B6B3C] uppercase">
                Tasting Architecture
              </p>
              <h2 className="font-display mt-3 text-4xl leading-tight font-medium text-[#1E1712]">
                Crisp phyllo, warm ghee, and emerald pistachios in quiet balance.
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {HERO_TASTING_NOTES.map((note) => (
                <div
                  key={note.index}
                  className="border-t border-[#DFD2BE] pt-4"
                >
                  <span className="font-display text-lg font-semibold text-[#A86D18]">
                    {note.index}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-[#1E1712]">
                    {note.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A3B30]">
                    {note.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={heroRef}
      id="hero"
      className="paper-grain relative min-h-[215vh] bg-[#FBF6EE] lg:min-h-[225vh]"
    >
      {/* Sticky full-viewport stage housing the scrubbed baklava platter */}
      <div className="sticky top-0 flex h-[100svh] w-full items-center overflow-x-clip pt-[74px]">
        {/* Ambient radial sunlight wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_42%,rgba(229,181,92,0.16),transparent_62%)]"
        />

        {/* Subtle editorial watermark gliding gently in opposite direction */}
        <motion.div
          aria-hidden="true"
          style={{ x: watermarkX }}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center font-display text-[19vw] leading-none font-semibold tracking-[-0.04em] text-[#1E1712]/[0.032]"
        >
          DOOBAK · 1994
        </motion.div>

        {/* Grounded platter shadow */}
        <motion.div
          aria-hidden="true"
          style={{ x: shadowX, y: platterY, scaleX: shadowScaleX }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-20 w-[min(70vw,300px)] -translate-x-1/2 translate-y-[105px] rounded-full bg-[#1E1712]/22 blur-2xl sm:w-[min(52vw,420px)] lg:translate-y-[185px] lg:w-[min(38vw,540px)]"
        />

        {/* SIGNATURE ANIMATION 1: Oversized Sliding & Rotating Baklava Platter */}
        <motion.div
          style={{
            x: platterX,
            y: platterY,
            rotate: platterRotate,
            scale: platterScale,
          }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        >
          <div className="relative w-[min(78vw,340px)] sm:w-[min(58vw,470px)] lg:w-[min(45vw,650px)]">
            <Image
              src="/images/hero-platter.webp"
              alt="Oversized hammered Persian brass platter of golden pistachio baklava"
              width={1100}
              height={939}
              priority
              sizes="(max-width: 640px) 78vw, (max-width: 1024px) 58vw, 45vw"
              className="h-auto w-full select-none drop-shadow-[0_24px_38px_rgba(30,23,18,0.22)]"
            />
          </div>
        </motion.div>

        {/* Foreground floating pistachios for multi-plane depth */}
        <motion.div
          aria-hidden="true"
          style={{
            x: pistachioX,
            y: pistachioY,
            rotate: pistachioRotate,
            opacity: pistachioOpacity,
          }}
          className="pointer-events-none absolute right-[4%] bottom-[12%] z-20 hidden w-28 sm:block lg:right-[6%] lg:bottom-[14%] lg:w-36"
        >
          <Image
            src="/images/floating-pistachios.webp"
            alt=""
            width={402}
            height={689}
            loading="eager"
            sizes="(max-width: 1024px) 112px, 144px"
            className="h-auto w-full select-none drop-shadow-[0_14px_20px_rgba(30,23,18,0.16)]"
          />
        </motion.div>

        {/* Stage 1 & Stage 2 editorial content overlays */}
        <div className="relative z-30 mx-auto h-full w-full max-w-7xl px-5 sm:px-8">
          {/* STAGE 1: Initial Hero Composition */}
          <motion.div
            style={{
              opacity: stageOneOpacity,
              y: stageOneY,
              pointerEvents: stageOnePointer,
            }}
            className="flex h-full flex-col justify-start pt-6 sm:pt-10 lg:justify-center lg:pt-0"
          >
            <div className="max-w-xl lg:max-w-[540px]">
              <p className="text-[11px] font-semibold tracking-[0.26em] text-[#A86D18] uppercase sm:text-xs">
                Artisan Persian Patisserie · Dubai · Since {BRAND_INFO.foundedYear}
              </p>

              <h1 className="font-display text-balance mt-3 text-[clamp(2.75rem,7.5vw,5.85rem)] leading-[0.93] font-medium tracking-[-0.025em] text-[#1E1712] sm:mt-4">
                Forty Layers of Golden{" "}
                <span className="italic text-[#8C5A10]">Persian Craft.</span>
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4A3B30] sm:mt-5 sm:text-base lg:text-lg">
                Paper-thin phyllo brushed with clarified butter, packed with
                emerald Iranian pistachios, and finished in saffron rosewater
                syrup before dawn.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-8">
                <a
                  id="hero-explore-collection-btn"
                  href="#collection"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#1E1712] px-6 py-3 text-xs font-semibold tracking-[0.08em] text-[#FBF6EE] uppercase transition-all hover:bg-[#33261D] sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-4 w-4 text-[#E5B55C]" />
                </a>
                <a
                  id="hero-watch-craft-btn"
                  href="#craft-assembly"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C88A2E]/45 bg-[#F4EBDD]/90 px-5 py-3 text-xs font-semibold tracking-[0.06em] text-[#1E1712] uppercase backdrop-blur-xs transition-colors hover:border-[#A86D18] sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  <span>Watch Craft Assemble</span>
                  <ArrowDownRight className="h-4 w-4 text-[#A86D18]" />
                </a>
              </div>

              <div className="mt-6 hidden items-center gap-6 border-t border-[#DFD2BE] pt-5 sm:flex">
                <div className="flex items-center gap-2">
                  <div className="flex text-[#C88A2E]">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                  </div>
                  <span className="text-xs font-semibold text-[#1E1712]">
                    {BRAND_INFO.rating} / 5 Guest Rating
                  </span>
                </div>
                <span className="h-3.5 w-px bg-[#DFD2BE]" />
                <span className="text-xs font-medium text-[#7A6759]">
                  {BRAND_INFO.hoursNote} · {BRAND_INFO.hours}
                </span>
              </div>
            </div>
          </motion.div>

          {/* STAGE 2: Heritage Showcase Composition (Reveals as Platter Sweeps Left) */}
          <motion.div
            style={{
              opacity: stageTwoOpacity,
              y: stageTwoY,
              pointerEvents: stageTwoPointer,
            }}
            className="pointer-events-none absolute inset-0 mx-auto flex max-w-7xl flex-col justify-start px-5 pt-6 sm:px-8 sm:pt-10 lg:items-end lg:justify-center lg:pt-0"
          >
            <div className="w-full max-w-xl lg:w-[50%] lg:pl-6">
              <p className="text-[11px] font-semibold tracking-[0.26em] text-[#4B6B3C] uppercase sm:text-xs">
                Crafted in Small Batches · JVC Dubai
              </p>

              <h2 className="font-display text-balance mt-3 text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.0] font-medium tracking-[-0.02em] text-[#1E1712]">
                Every fold balances{" "}
                <span className="italic text-[#8C5A10]">shatter</span> and{" "}
                <span className="italic text-[#4B6B3C]">silk.</span>
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5 lg:mt-7">
                {HERO_TASTING_NOTES.map((note) => (
                  <div
                    key={note.index}
                    className="border-t border-[#DFD2BE] pt-3"
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-base font-semibold text-[#A86D18]">
                        {note.index}
                      </span>
                      <h3 className="text-sm font-semibold text-[#1E1712]">
                        {note.title}
                      </h3>
                    </div>
                    <p className="mt-1 hidden text-xs leading-relaxed text-[#4A3B30] sm:block">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 hidden grid-cols-4 gap-3 border-t border-[#DFD2BE] pt-4 lg:grid">
                {HERITAGE_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-display text-xl font-semibold text-[#1E1712]">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-[#7A6759]">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue indicator */}
        <motion.div
          style={{ opacity: cueOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-[#7A6759] uppercase lg:flex"
        >
          <span>Scroll to glide platter</span>
          <span className="inline-block h-3.5 w-px bg-[#C88A2E]" />
        </motion.div>
      </div>
    </section>
  );
}
