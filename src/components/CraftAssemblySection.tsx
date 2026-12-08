"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { CRAFT_LAYERS } from "@/data/craft";

const PHASES = [
  { label: "01 Exploded", range: [0, 0.25] },
  { label: "02 Layered", range: [0.25, 0.52] },
  { label: "03 Glazed", range: [0.52, 0.72] },
  { label: "04 Assembled", range: [0.72, 1] },
];

export function CraftAssemblySection() {
  const assemblyRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(true);
  const [activePhase, setActivePhase] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: assemblyRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 26,
    mass: 0.3,
  });

  useEffect(() => {
    return smoothProgress.on("change", (v) => {
      if (v < 0.25) setActivePhase(0);
      else if (v < 0.52) setActivePhase(1);
      else if (v < 0.72) setActivePhase(2);
      else setActivePhase(3);
    });
  }, [smoothProgress]);

  // Exploded layers -> converged center -> cross-fade into assembled masterpiece
  const layerFadeOut = useTransform(smoothProgress, [0, 0.58, 0.73], [1, 1, 0]);

  // Layer 1: Bottom 40-sheet golden phyllo & brass bed
  const phylloY = useTransform(
    smoothProgress,
    [0, 0.28, 0.62],
    isDesktop ? [150, 68, 28] : [105, 42, 18]
  );
  const phylloRotate = useTransform(smoothProgress, [0, 0.55], [7, 0]);
  const phylloScale = useTransform(smoothProgress, [0, 0.62], [0.92, 1.02]);

  // Layer 2: Floating Iranian pistachios (upper-left -> center)
  const pistachioX = useTransform(
    smoothProgress,
    [0, 0.35, 0.65],
    isDesktop ? [-155, -54, 0] : [-72, -24, 0]
  );
  const pistachioY = useTransform(
    smoothProgress,
    [0, 0.35, 0.65],
    isDesktop ? [-115, -36, 0] : [-82, -22, 0]
  );
  const pistachioRotate = useTransform(smoothProgress, [0, 0.65], [-16, 0]);
  const pistachioScale = useTransform(smoothProgress, [0, 0.65], [0.9, 0.72]);

  // Layer 3: Hand-rolled pistachio-walnut crown (floating above -> drops into tray)
  const crownX = useTransform(
    smoothProgress,
    [0, 0.4, 0.66],
    isDesktop ? [42, 12, 0] : [20, 6, 0]
  );
  const crownY = useTransform(
    smoothProgress,
    [0, 0.4, 0.66],
    isDesktop ? [-92, -24, -6] : [-68, -16, -4]
  );
  const crownRotate = useTransform(smoothProgress, [0, 0.66], [10, 0]);
  const crownScale = useTransform(smoothProgress, [0, 0.66], [0.82, 0.94]);

  // Layer 4: Luminous saffron honey glaze ribbon (upper-right -> pours over center)
  const honeyX = useTransform(
    smoothProgress,
    [0, 0.45, 0.68],
    isDesktop ? [150, 44, 0] : [68, 18, 0]
  );
  const honeyY = useTransform(
    smoothProgress,
    [0, 0.45, 0.68],
    isDesktop ? [-145, -44, -10] : [-96, -24, -6]
  );
  const honeyRotate = useTransform(smoothProgress, [0, 0.68], [-12, 0]);
  const honeyScale = useTransform(smoothProgress, [0, 0.68], [0.92, 1.04]);

  // Assembled Masterpiece Climax (cross-fades in cleanly once ingredients align)
  const assembledOpacity = useTransform(smoothProgress, [0.58, 0.74, 1], [0, 1, 1]);
  const assembledScale = useTransform(smoothProgress, [0.58, 0.82, 1], [0.85, 1.04, 1.0]);
  const assembledRotate = useTransform(smoothProgress, [0.58, 0.92], [-8, 3]);
  const haloOpacity = useTransform(smoothProgress, [0.56, 0.78, 1], [0, 0.9, 0.75]);
  const haloScale = useTransform(smoothProgress, [0.56, 0.86], [0.74, 1.06]);

  // Floating Spec Callout Cards: outward exploded coordinates -> tightly docked ledger
  const cardLeftX = useTransform(smoothProgress, [0, 0.75], [-34, 0]);
  const cardRightX = useTransform(smoothProgress, [0, 0.75], [34, 0]);
  const cardTopY = useTransform(smoothProgress, [0, 0.75], [-26, 0]);
  const cardBottomY = useTransform(smoothProgress, [0, 0.75], [26, 0]);

  const jumpToPhase = (idx: number) => {
    const el = assemblyRef.current;
    if (!el) return;
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const targets = [0.05, 0.38, 0.62, 0.92];
    const targetY = sectionTop + scrollable * (targets[idx] ?? 0);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  if (prefersReducedMotion) {
    return (
      <section
        id="craft-assembly"
        className="navy-grain relative bg-[#0B162B] py-20 lg:py-28"
      >
        <div className="gold-hairline absolute top-0 inset-x-0" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_52%,rgba(212,168,71,0.12)_0%,rgba(19,44,86,0.34)_44%,transparent_76%)]"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#7FB069] uppercase">
              Exploded to Assembled · Craft Anatomy
            </p>
            <h2 className="font-display text-balance mt-3 text-4xl font-medium tracking-[-0.02em] text-[#F6F0E4] sm:text-5xl">
              Four Elements.{" "}
              <span className="gold-text-glow italic text-[#F3D58D]">
                One Golden Moment.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#C7C0B3]">
              Every signature Doobak piece brings together hand-stretched
              phyllo, emerald Iranian pistachios, saffron-rose honey, and
              traditional Persian presentation.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {CRAFT_LAYERS.map((layer) => (
                <div
                  key={layer.id}
                  className="navy-gold-card rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-semibold text-[#F3D58D]">
                      {layer.number}
                    </span>
                    <span className="text-[11px] font-semibold tracking-wider text-[#7FB069] uppercase">
                      {layer.metric}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-2xl font-medium text-[#F6F0E4]">
                    {layer.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#8F99AD]">
                    {layer.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#C7C0B3]">
                    {layer.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <div className="relative flex w-full max-w-[380px] items-center justify-center rounded-full border border-[#D4A847]/35 bg-[radial-gradient(circle,rgba(243,213,141,0.22)_0%,rgba(16,30,56,0.92)_68%)] p-8 shadow-[0_24px_56px_rgba(0,0,0,0.68)]">
                <Image
                  src="/images/plated-masterpiece.webp"
                  alt="Finished Doobak Persian baklava crown plated on hammered brass"
                  width={960}
                  height={959}
                  loading="eager"
                  sizes="(max-width: 640px) 220px, (max-width: 1024px) 320px, 400px"
                  className="h-auto w-full drop-shadow-[0_28px_42px_rgba(0,0,0,0.72)]"
                />
              </div>
              <p className="mt-4 text-center text-xs font-medium tracking-[0.2em] text-[#8F99AD] uppercase">
                Final Plated Crown · Signature Tasting Presentation
              </p>
            </div>
          </div>
        </div>

        <div className="gold-hairline absolute bottom-0 inset-x-0" aria-hidden="true" />
      </section>
    );
  }

  return (
    <section
      ref={assemblyRef}
      id="craft-assembly"
      className="navy-grain relative h-[300vh] bg-[#0B162B] md:h-[340vh]"
    >
      <div className="gold-hairline absolute top-0 inset-x-0" aria-hidden="true" />

      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-x-clip pt-[86px] pb-6 sm:pb-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_52%,rgba(212,168,71,0.12)_0%,rgba(19,44,86,0.34)_44%,transparent_76%)]"
        />

        {/* Top Editorial Header & Phase Bar */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-3 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.25em] text-[#7FB069] uppercase sm:text-xs">
              Exploded to Assembled · Craft Choreography
            </p>
            <h2 className="font-display mt-1.5 text-[clamp(2rem,4vw,3.35rem)] leading-[1.02] font-medium tracking-[-0.02em] text-[#F6F0E4]">
              Four Elements.{" "}
              <span className="gold-text-glow italic text-[#F3D58D]">
                One Golden Bite.
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Assembly sequence progress"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#D4A847]/22 bg-[#081224]/90 p-1"
          >
            {PHASES.map((phase, idx) => {
              const isActive = activePhase === idx;
              return (
                <button
                  key={phase.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => jumpToPhase(idx)}
                  className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-all duration-300 ${
                    isActive ? "tab-gold-active" : "tab-gold-idle"
                  }`}
                >
                  {phase.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Choreography Canvas */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-5 sm:px-8">
          {/* Desktop Left Column Spec Callouts (01 & 02) */}
          <div className="pointer-events-none hidden w-[280px] flex-col gap-10 lg:flex xl:w-[310px]">
            <motion.div
              style={{ x: cardLeftX, y: cardTopY }}
              className={`navy-gold-card rounded-2xl p-5 transition-all duration-300 ${
                activePhase === 1
                  ? "!border-[#F3D58D]/65 !bg-[#152747] shadow-[0_0_32px_-6px_rgba(212,168,71,0.32)]"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="font-display text-lg text-[#F3D58D]">
                  {CRAFT_LAYERS[1].number}
                </span>
                <span className="tracking-wider text-[#7FB069] uppercase">
                  {CRAFT_LAYERS[1].metric}
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-medium text-[#F6F0E4]">
                {CRAFT_LAYERS[1].title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C7C0B3]">
                {CRAFT_LAYERS[1].detail}
              </p>
            </motion.div>

            <motion.div
              style={{ x: cardLeftX, y: cardBottomY }}
              className={`navy-gold-card rounded-2xl p-5 transition-all duration-300 ${
                activePhase === 0
                  ? "!border-[#F3D58D]/65 !bg-[#152747] shadow-[0_0_32px_-6px_rgba(212,168,71,0.32)]"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="font-display text-lg text-[#F3D58D]">
                  {CRAFT_LAYERS[0].number}
                </span>
                <span className="tracking-wider text-[#7FB069] uppercase">
                  {CRAFT_LAYERS[0].metric}
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-medium text-[#F6F0E4]">
                {CRAFT_LAYERS[0].title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C7C0B3]">
                {CRAFT_LAYERS[0].detail}
              </p>
            </motion.div>
          </div>

          {/* Center Stacked Visual Stage */}
          <div className="relative flex h-[320px] flex-1 items-center justify-center sm:h-[400px] lg:h-[470px]">
            {/* Warm Golden Halo Ring behind assembled climax */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: haloOpacity, scale: haloScale }}
              className="pointer-events-none absolute flex h-[270px] w-[270px] items-center justify-center rounded-full border border-[#F3D58D]/40 bg-[radial-gradient(circle,rgba(243,213,141,0.30)_0%,rgba(212,168,71,0.10)_45%,rgba(11,22,43,0)_74%)] sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]"
            >
              <div className="h-[112%] w-[112%] shrink-0 rounded-full border border-dashed border-[#D4A847]/22" />
            </motion.div>

            {/* Grounded shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 h-12 w-56 rounded-full bg-[#02060E]/70 blur-2xl sm:w-72"
            />

            {/* LAYER 1: Forty-Sheet Crisp Phyllo Lattice & Brass Rim Base */}
            <motion.div
              style={{
                y: phylloY,
                rotate: phylloRotate,
                scale: phylloScale,
                opacity: layerFadeOut,
              }}
              className="pointer-events-none absolute z-10 w-[230px] sm:w-[310px] lg:w-[350px]"
            >
              <svg
                viewBox="0 0 360 150"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Layered golden phyllo pastry sheets and hammered brass rim"
                className="h-auto w-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]"
              >
                <defs>
                  <linearGradient
                    id="brassRim"
                    x1="20"
                    y1="75"
                    x2="340"
                    y2="130"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#8F6B36" />
                    <stop offset="50%" stopColor="#E6C374" />
                    <stop offset="100%" stopColor="#6B4C22" />
                  </linearGradient>
                  <linearGradient
                    id="phylloGold"
                    x1="40"
                    y1="20"
                    x2="320"
                    y2="110"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#F8DFA6" />
                    <stop offset="50%" stopColor="#DFAD55" />
                    <stop offset="100%" stopColor="#B87A24" />
                  </linearGradient>
                </defs>
                {/* Brass base silhouette */}
                <ellipse
                  cx="180"
                  cy="108"
                  rx="156"
                  ry="32"
                  fill="url(#brassRim)"
                />
                <ellipse
                  cx="180"
                  cy="103"
                  rx="138"
                  ry="25"
                  fill="#4E351A"
                />
                {/* Crisp staggered golden phyllo sheets */}
                <path
                  d="M44 92C90 66 270 66 316 92C270 112 90 112 44 92Z"
                  fill="url(#phylloGold)"
                  stroke="#9F691C"
                  strokeWidth="1"
                />
                <path
                  d="M52 80C98 54 262 54 308 80C262 100 98 100 52 80Z"
                  fill="#F1CB7D"
                  fillOpacity="0.92"
                  stroke="#B87A24"
                  strokeWidth="0.9"
                />
                <path
                  d="M64 68C108 42 252 42 296 68C252 88 108 88 64 68Z"
                  fill="#F8DF9F"
                  fillOpacity="0.94"
                  stroke="#C88A2E"
                  strokeWidth="0.9"
                />
                <path
                  d="M78 56C118 33 242 33 282 56C242 74 118 74 78 56Z"
                  fill="#FBE9BC"
                  fillOpacity="0.9"
                  stroke="#D9A148"
                  strokeWidth="0.8"
                />
              </svg>
            </motion.div>

            {/* LAYER 2: Floating Iranian Pistachios (Real RGBA Cutout) */}
            <motion.div
              style={{
                x: pistachioX,
                y: pistachioY,
                rotate: pistachioRotate,
                scale: pistachioScale,
                opacity: layerFadeOut,
              }}
              className="pointer-events-none absolute z-20 w-[135px] sm:w-[175px] lg:w-[205px]"
            >
              <Image
                src="/images/floating-pistachios.webp"
                alt="Floating roasted emerald Iranian pistachios"
                width={402}
                height={689}
                loading="eager"
                sizes="(max-width: 640px) 135px, (max-width: 1024px) 175px, 205px"
                className="h-auto w-full select-none drop-shadow-[0_16px_26px_rgba(0,0,0,0.62)]"
              />
            </motion.div>

            {/* LAYER 3: Hand-Rolled Pistachio Walnut Crown (Real RGBA Cutout) */}
            <motion.div
              style={{
                x: crownX,
                y: crownY,
                rotate: crownRotate,
                scale: crownScale,
                opacity: layerFadeOut,
              }}
              className="pointer-events-none absolute z-30 w-[195px] sm:w-[265px] lg:w-[305px]"
            >
              <Image
                src="/images/pastry-crown.webp"
                alt="Handcrafted emerald pistachio baklava crown with chocolate walnut center"
                width={840}
                height={716}
                loading="eager"
                sizes="(max-width: 640px) 195px, (max-width: 1024px) 265px, 305px"
                className="h-auto w-full select-none drop-shadow-[0_24px_34px_rgba(0,0,0,0.68)]"
              />
            </motion.div>

            {/* LAYER 4: Luminous Saffron & Rosewater Honey Drizzle Ribbon */}
            <motion.div
              style={{
                x: honeyX,
                y: honeyY,
                rotate: honeyRotate,
                scale: honeyScale,
                opacity: layerFadeOut,
              }}
              className="pointer-events-none absolute z-40 w-[180px] sm:w-[240px] lg:w-[270px]"
            >
              <svg
                viewBox="0 0 280 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Translucent golden saffron and rosewater honey drizzle"
                className="h-auto w-full drop-shadow-[0_12px_22px_rgba(243,213,141,0.42)]"
              >
                <defs>
                  <linearGradient
                    id="honeyRibbon"
                    x1="20"
                    y1="20"
                    x2="250"
                    y2="160"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#FFE59A" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#E6B24E" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#B87616" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
                <path
                  d="M36 42C82 14 146 78 192 42C226 16 254 44 234 78C214 112 146 84 114 124C92 150 54 134 68 104C82 76 138 106 184 72"
                  stroke="url(#honeyRibbon)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M42 38C84 14 144 72 188 40"
                  stroke="#FFF7D6"
                  strokeOpacity="0.78"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="218" cy="134" r="7" fill="#E6B24E" fillOpacity="0.95" />
                <circle cx="215.5" cy="131.5" r="2.2" fill="#FFF6CF" />
                <circle cx="148" cy="154" r="5" fill="#D4A847" fillOpacity="0.92" />
                <path
                  d="M118 62C127 57 136 64 145 59"
                  stroke="#C93B41"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M194 92C202 86 211 89 217 83"
                  stroke="#C93B41"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* ASSEMBLED CLIMAX: Plated Masterpiece locks seamlessly into place */}
            <motion.div
              style={{
                opacity: assembledOpacity,
                scale: assembledScale,
                rotate: assembledRotate,
              }}
              className="pointer-events-none relative z-50 w-[250px] sm:w-[340px] lg:w-[400px]"
            >
              <Image
                src="/images/plated-masterpiece.webp"
                alt="Finished Doobak pistachio walnut baklava masterpiece plated in hammered Persian brass"
                width={960}
                height={959}
                loading="eager"
                sizes="(max-width: 640px) 250px, (max-width: 1024px) 340px, 400px"
                className="h-auto w-full select-none drop-shadow-[0_28px_42px_rgba(0,0,0,0.72)]"
              />
            </motion.div>
          </div>

          {/* Desktop Right Column Spec Callouts (03 & 04) */}
          <div className="pointer-events-none hidden w-[280px] flex-col gap-10 lg:flex xl:w-[310px]">
            <motion.div
              style={{ x: cardRightX, y: cardTopY }}
              className={`navy-gold-card rounded-2xl p-5 transition-all duration-300 ${
                activePhase === 2
                  ? "!border-[#F3D58D]/65 !bg-[#152747] shadow-[0_0_32px_-6px_rgba(212,168,71,0.32)]"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="font-display text-lg text-[#F3D58D]">
                  {CRAFT_LAYERS[2].number}
                </span>
                <span className="tracking-wider text-[#7FB069] uppercase">
                  {CRAFT_LAYERS[2].metric}
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-medium text-[#F6F0E4]">
                {CRAFT_LAYERS[2].title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C7C0B3]">
                {CRAFT_LAYERS[2].detail}
              </p>
            </motion.div>

            <motion.div
              style={{ x: cardRightX, y: cardBottomY }}
              className={`navy-gold-card rounded-2xl p-5 transition-all duration-300 ${
                activePhase === 3
                  ? "!border-[#F3D58D]/75 !bg-[linear-gradient(155deg,#1C3159_0%,#0E1D38_100%)] shadow-[0_0_36px_-6px_rgba(243,213,141,0.38)]"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="font-display text-lg text-[#F3D58D]">
                  {CRAFT_LAYERS[3].number}
                </span>
                <span
                  className={`tracking-wider uppercase ${
                    activePhase === 3 ? "text-[#F3D58D]" : "text-[#7FB069]"
                  }`}
                >
                  {CRAFT_LAYERS[3].metric}
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-medium text-[#F6F0E4]">
                {CRAFT_LAYERS[3].title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C7C0B3]">
                {CRAFT_LAYERS[3].detail}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Mobile/Tablet Active Layer Narrative Strip + Bottom Scrubber */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mb-4 rounded-xl border border-[#D4A847]/25 bg-[#101E38]/92 px-4 py-3 lg:hidden">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-display text-lg font-medium text-[#F6F0E4]">
                {CRAFT_LAYERS[activePhase].number} ·{" "}
                {CRAFT_LAYERS[activePhase].title}
              </span>
              <span className="text-[11px] font-semibold tracking-wider text-[#7FB069] uppercase">
                {CRAFT_LAYERS[activePhase].metric}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#C7C0B3]">
              {CRAFT_LAYERS[activePhase].detail}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] font-medium tracking-[0.2em] text-[#8F99AD] uppercase">
              Scroll to assemble / reverse
            </span>
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[#1B2D4E]">
              <motion.div
                style={{ scaleX: smoothProgress, transformOrigin: "left" }}
                className="h-full w-full bg-[#D4A847] bg-[linear-gradient(90deg,#9E7322_0%,#F3D58D_55%,#D4A847_100%)] shadow-[0_0_12px_rgba(243,213,141,0.55)]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="gold-hairline absolute bottom-0 inset-x-0" aria-hidden="true" />
    </section>
  );
}
