"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND_INFO } from "@/data/brand";

const OCCASION_TYPES = [
  "Luxury Gift Box",
  "Corporate Gifting",
  "Wedding & Events",
  "Table Reservation",
] as const;

export function InquirySection() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [occasion, setOccasion] = useState<string>(OCCASION_TYPES[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setErrorMsg("Please enter your name and phone number or email.");
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  };

  const whatsappInquiryUrl = `${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    `Hello Doobak Dubai,\n\nI would like to inquire about: ${occasion}\nName: ${
      name || "Guest"
    }\nContact: ${contact || "N/A"}\nDetails: ${
      message || "Please share availability and box options."
    }`
  )}`;

  return (
    <section
      id="visit"
      className="navy-grain relative bg-[#0B162B] py-20 lg:py-28"
    >
      <div className="gold-hairline absolute top-0 inset-x-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Dubai Boutique Information */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#E8C46D] uppercase">
              Visit & Concierge · Dubai
            </p>
            <h2 className="font-display text-balance mt-3 text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.02em] text-[#F6F0E4]">
              Order Fresh, Reserve a Table, or{" "}
              <span className="gold-text-glow italic text-[#F3D58D]">
                Gift at Scale.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#C7C0B3] sm:text-base">
              Visit our Dubai dessert boutique for warm Kunafa and Persian tea
              every evening until 01:30 AM, or coordinate custom ribbon boxes for
              events across the UAE.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#D4A847]/20 pt-7">
              <div className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4A847]/28 bg-[#101E38] text-[#F3D58D]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#F6F0E4] uppercase">
                    Dubai Boutique
                  </div>
                  <p className="mt-0.5 text-sm text-[#C7C0B3]">
                    {BRAND_INFO.addressPrimary}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4A847]/28 bg-[#101E38] text-[#F3D58D]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#F6F0E4] uppercase">
                    Opening Hours
                  </div>
                  <p className="mt-0.5 text-sm text-[#C7C0B3]">
                    {BRAND_INFO.hoursNote} · {BRAND_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4A847]/28 bg-[#101E38] text-[#F3D58D]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#F6F0E4] uppercase">
                    Direct Line & WhatsApp
                  </div>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="mt-0.5 block text-sm font-medium text-[#C7C0B3] transition-colors hover:text-[#F3D58D]"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4A847]/28 bg-[#101E38] text-[#F3D58D]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#F6F0E4] uppercase">
                    Concierge Email
                  </div>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="mt-0.5 block text-sm font-medium text-[#C7C0B3] transition-colors hover:text-[#F3D58D]"
                  >
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="navy-gold-card rounded-3xl p-6 sm:p-10">
              {submitted ? (
                <div id="inquiry-confirmation" className="py-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#7FB069]/35 bg-[#7FB069]/15 text-[#7FB069]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-4 text-3xl font-medium text-[#F6F0E4]">
                    Thank you, {name}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C7C0B3]">
                    Your request for{" "}
                    <span className="font-semibold text-[#F3D58D]">
                      {occasion}
                    </span>{" "}
                    is prepared. For immediate Dubai kitchen confirmation, send
                    it directly via WhatsApp or start another note below.
                  </p>

                  <div className="mt-5 rounded-xl border border-[#D4A847]/24 bg-[#071020]/90 p-4 text-xs text-[#C7C0B3]">
                    <div>
                      <strong className="text-[#F6F0E4]">Guest:</strong> {name} (
                      {contact})
                    </div>
                    <div className="mt-1">
                      <strong className="text-[#F6F0E4]">Occasion:</strong>{" "}
                      {occasion}
                    </div>
                    {message && (
                      <div className="mt-1">
                        <strong className="text-[#F6F0E4]">Notes:</strong>{" "}
                        {message}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={whatsappInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#2F5A34] px-6 py-3 text-xs font-semibold tracking-[0.12em] text-[#F6F0E4] uppercase transition-colors hover:bg-[#3A6D40]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setContact("");
                        setMessage("");
                      }}
                      className="rounded-full border border-[#D4A847]/30 px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#F3D58D] uppercase transition-colors hover:border-[#F3D58D] hover:bg-[#101E38]"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-display text-3xl font-medium text-[#F6F0E4]">
                    Bespoke Gifting & Event Inquiry
                  </h3>
                  <p className="mt-1.5 text-sm text-[#8F99AD]">
                    Tell us about your gathering, preferred assortment, or table
                    visit.
                  </p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold tracking-wider text-[#C7C0B3] uppercase"
                      >
                        Full Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Layla Al Mansoor"
                        className="mt-2 w-full rounded-xl border border-[#D4A847]/24 bg-[#071020]/90 px-4 py-3 text-sm text-[#F6F0E4] placeholder:text-[#707F99] focus:border-[#F3D58D] focus:bg-[#091529] focus:ring-2 focus:ring-[#D4A847]/20 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-contact"
                        className="block text-xs font-semibold tracking-wider text-[#C7C0B3] uppercase"
                      >
                        Phone or Email
                      </label>
                      <input
                        id="inquiry-contact"
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+971 50 ... or name@example.com"
                        className="mt-2 w-full rounded-xl border border-[#D4A847]/24 bg-[#071020]/90 px-4 py-3 text-sm text-[#F6F0E4] placeholder:text-[#707F99] focus:border-[#F3D58D] focus:bg-[#091529] focus:ring-2 focus:ring-[#D4A847]/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <span className="block text-xs font-semibold tracking-wider text-[#C7C0B3] uppercase">
                      Inquiry Type
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
                      {OCCASION_TYPES.map((type) => {
                        const active = occasion === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setOccasion(type)}
                            className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all ${
                              active ? "tab-gold-active" : "tab-gold-idle"
                            }`}
                          >
                            {active && (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#F3D58D] shadow-[0_0_8px_rgba(243,213,141,0.85)]"
                              />
                            )}
                            <span>{type}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold tracking-wider text-[#C7C0B3] uppercase"
                    >
                      Assortment Notes & Preferred Date
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Box count, preferred flavors, custom ribbon color, or Dubai delivery timing..."
                      className="mt-2 w-full rounded-xl border border-[#D4A847]/24 bg-[#071020]/90 px-4 py-3 text-sm text-[#F6F0E4] placeholder:text-[#707F99] focus:border-[#F3D58D] focus:bg-[#091529] focus:ring-2 focus:ring-[#D4A847]/20 focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="mt-3 text-xs font-medium text-[#FCA5A5]"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <button
                      id="inquiry-submit-btn"
                      type="submit"
                      className="btn-gold-foil rounded-full border border-[#F3D58D]/50 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#060D1A] uppercase"
                    >
                      Prepare Inquiry
                    </button>
                    <a
                      href={whatsappInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#7FB069] uppercase hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Or message directly on WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
