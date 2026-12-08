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
          ? "border-b border-[#DFD2BE]/85 bg-[#FBF6EE]/90 shadow-[0_6px_28px_rgba(30,23,18,0.05)] backdrop-blur-md"
          : "border-b border-transparent bg-[#FBF6EE]/65 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#hero"
          id="nav-brand-logo"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C88A2E]/40 bg-[#F4EBDD] text-[#A86D18] transition-transform duration-300 group-hover:rotate-45"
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
                fillOpacity="0.22"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-semibold tracking-[0.06em] text-[#1E1712] sm:text-2xl">
              {BRAND_INFO.name.toUpperCase()}
            </span>
            <span className="mt-0.5 whitespace-nowrap text-[9px] font-medium tracking-[0.16em] text-[#7A6759] uppercase sm:text-[10px] sm:tracking-[0.24em]">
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
              className="text-sm font-medium tracking-wide text-[#4A3B30] transition-colors hover:text-[#A86D18]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            id="nav-order-drawer-btn"
            type="button"
            onClick={() => setIsOpen(true)}
            className="relative inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#1E1712]/20 bg-[#1E1712] px-3.5 py-2 text-[11px] font-semibold tracking-[0.1em] text-[#FBF6EE] uppercase transition-all hover:border-[#A86D18] hover:bg-[#31241B] sm:gap-2.5 sm:px-4 sm:text-xs sm:tracking-[0.12em]"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-[#E5B55C]" />
            <span>Tasting Box</span>
            {totalCount > 0 && (
              <span
                id="nav-order-count"
                className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#C88A2E] px-1.5 text-[11px] font-bold text-[#1E1712]"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD2BE] bg-[#F4EBDD] text-[#1E1712] md:hidden"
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
            className="overflow-hidden border-t border-[#DFD2BE] bg-[#FBF6EE]/95 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#EFE3D0] py-3 font-display text-2xl text-[#1E1712] transition-colors hover:text-[#A86D18]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 text-xs text-[#7A6759]">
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
