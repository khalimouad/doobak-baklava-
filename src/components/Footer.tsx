import { BRAND_INFO, NAV_LINKS, SOCIAL_LINKS } from "@/data/brand";

export function Footer() {
  return (
    <footer className="relative bg-[#040914] pt-16 pb-10 text-[#F6F0E4]">
      <div className="gold-hairline absolute top-0 inset-x-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 border-b border-[#D4A847]/18 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#F3D58D] uppercase">
              Doobak Baklava · Est. {BRAND_INFO.foundedYear}
            </p>
            <h2 className="font-display mt-3 text-3xl font-medium text-[#F6F0E4] sm:text-4xl">
              Crafted with patience, served with Persian warmth.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#8F99AD]">
              Handcrafted Persian baklava, warm Kunafa, and luxury gift boxes
              prepared daily in Dubai.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#F3D58D] uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#C7C0B3] transition-colors hover:text-[#F3D58D]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#F3D58D] uppercase">
              Dubai Boutique
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#C7C0B3]">
              <p>{BRAND_INFO.addressPrimary}</p>
              <p className="text-[#8F99AD]">
                {BRAND_INFO.hoursNote} · {BRAND_INFO.hours}
              </p>
              <p>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:text-[#F3D58D]"
                >
                  {BRAND_INFO.email}
                </a>{" "}
                ·{" "}
                <a href={BRAND_INFO.phoneHref} className="hover:text-[#F3D58D]">
                  {BRAND_INFO.phoneDisplay}
                </a>
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold tracking-wider text-[#F3D58D] uppercase hover:underline"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Wordmark Sign-off */}
        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="font-display text-5xl leading-none font-semibold tracking-[0.06em] text-[#D4A847]/[0.14] select-none sm:text-7xl">
            DOOBAK
          </div>
          <p className="text-xs text-[#8F99AD]">
            © 2026 {BRAND_INFO.fullName} · Inspired by{" "}
            <a
              href={BRAND_INFO.liveDomain}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F3D58D] hover:underline"
            >
              doobak.ae
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
