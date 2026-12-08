"use client";

import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BRAND_INFO, NAV_LINKS } from "@/data/brand";
import { useOrder } from "@/context/OrderContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, setIsOpen } = useOrder();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#D4A847]/22 bg-[#060D1A]/92 shadow-[0_10px_34px_rgba(0,0,0,0.55)] backdrop-blur-md"
          : "border-b border-[#D4A847]/10 bg-[#060D1A]/68 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-8">
        <a
          href="#hero"
          id="nav-brand-logo"
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4A847]/45 bg-[#101E38] text-[#F3D58D] shadow-[0_0_18px_rgba(212,168,71,0.22)] transition-transform duration-300 group-hover:rotate-45 sm:h-9 sm:w-9"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 1L14.5 8L8 15L1.5 8L8 1Z"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <path
                d="M8 4.2L11.8 8L8 11.8L4.2 8L8 4.2Z"
                fill="currentColor"
                fillOpacity="0.28"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold tracking-[0.06em] text-[#F6F0E4] sm:text-2xl">
              {BRAND_INFO.name.toUpperCase()}
            </span>
            <span className="mt-0.5 whitespace-nowrap text-[8.5px] font-medium tracking-[0.14em] text-[#8F99AD] uppercase sm:text-[10px] sm:tracking-[0.24em]">
              Est. {BRAND_INFO.foundedYear} · Dubai
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-[#C7C0B3] transition-colors hover:text-[#F3D58D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <button
            id="nav-order-drawer-btn"
            type="button"
            onClick={() => setIsOpen(true)}
            className="btn-gold-foil relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#F3D58D]/50 px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.06em] text-[#060D1A] uppercase sm:gap-2.5 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.12em]"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-[#060D1A]" />
            <span>Tasting Box</span>
            {totalCount > 0 && (
              <span
                id="nav-order-count"
                className="inline-flex h-4 min-w-[18px] items-center justify-center rounded-full bg-[#060D1A] px-1 text-[10px] font-bold text-[#F3D58D] sm:h-5 sm:min-w-[20px] sm:px-1.5 sm:text-[11px]"
              >
                {totalCount}
              </span>
            )}
          </button>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A847]/28 bg-[#101E38] text-[#F6F0E4] transition-colors hover:border-[#F3D58D] sm:h-10 sm:w-10 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#D4A847]/20 bg-[#081224]/96 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#D4A847]/14 py-3 font-display text-2xl text-[#F6F0E4] transition-colors hover:text-[#F3D58D]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 text-xs text-[#8F99AD]">
                {BRAND_INFO.hoursNote} · {BRAND_INFO.hours} ·{" "}
                {BRAND_INFO.addressPrimary}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
