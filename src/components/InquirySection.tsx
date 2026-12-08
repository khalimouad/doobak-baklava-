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
      className="paper-grain relative border-t border-[#DFD2BE] bg-[#F4EBDD] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Dubai Boutique Information */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#A86D18] uppercase">
              Visit & Concierge · Dubai
            </p>
            <h2 className="font-display text-balance mt-3 text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.02em] text-[#1E1712]">
              Order Fresh, Reserve a Table, or{" "}
              <span className="italic text-[#4B6B3C]">Gift at Scale.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4A3B30] sm:text-base">
              Visit our Dubai dessert boutique for warm Kunafa and Persian tea
              every evening until 01:30 AM, or coordinate custom ribbon boxes for
              events across the UAE.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#DFD2BE] pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A86D18]" />
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#1E1712] uppercase">
                    Dubai Boutique
                  </div>
                  <p className="mt-0.5 text-sm text-[#4A3B30]">
                    {BRAND_INFO.addressPrimary}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A86D18]" />
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#1E1712] uppercase">
                    Opening Hours
                  </div>
                  <p className="mt-0.5 text-sm text-[#4A3B30]">
                    {BRAND_INFO.hoursNote} · {BRAND_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A86D18]" />
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#1E1712] uppercase">
                    Direct Line & WhatsApp
                  </div>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="mt-0.5 block text-sm font-medium text-[#1E1712] hover:text-[#A86D18]"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A86D18]" />
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#1E1712] uppercase">
                    Concierge Email
                  </div>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="mt-0.5 block text-sm font-medium text-[#1E1712] hover:text-[#A86D18]"
                  >
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#DFD2BE] bg-[#FBF6EE] p-6 shadow-[0_18px_40px_rgba(30,23,18,0.05)] sm:p-10">
              {submitted ? (
                <div id="inquiry-confirmation" className="py-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E6EDE0] text-[#4B6B3C]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-4 text-3xl font-medium text-[#1E1712]">
                    Thank you, {name}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A3B30]">
                    Your request for{" "}
                    <span className="font-semibold text-[#1E1712]">
                      {occasion}
                    </span>{" "}
                    is prepared. For immediate Dubai kitchen confirmation, send
                    it directly via WhatsApp or start another note below.
                  </p>

                  <div className="mt-5 rounded-xl border border-[#DFD2BE] bg-[#F4EBDD] p-4 text-xs text-[#4A3B30]">
                    <div>
                      <strong>Guest:</strong> {name} ({contact})
                    </div>
                    <div className="mt-1">
                      <strong>Occasion:</strong> {occasion}
                    </div>
                    {message && (
                      <div className="mt-1">
                        <strong>Notes:</strong> {message}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={whatsappInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#4B6B3C] px-6 py-3 text-xs font-semibold tracking-[0.12em] text-[#FBF6EE] uppercase transition-colors hover:bg-[#3A542E]"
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
                      className="rounded-full border border-[#DFD2BE] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#4A3B30] uppercase hover:border-[#1E1712]"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-display text-3xl font-medium text-[#1E1712]">
                    Bespoke Gifting & Event Inquiry
                  </h3>
                  <p className="mt-1.5 text-sm text-[#7A6759]">
                    Tell us about your gathering, preferred assortment, or table
                    visit.
                  </p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold tracking-wider text-[#4A3B30] uppercase"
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
                        className="mt-2 w-full rounded-xl border border-[#DFD2BE] bg-[#F4EBDD]/55 px-4 py-3 text-sm text-[#1E1712] placeholder:text-[#7A6759]/70 focus:border-[#A86D18] focus:bg-[#FBF6EE] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-contact"
                        className="block text-xs font-semibold tracking-wider text-[#4A3B30] uppercase"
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
                        className="mt-2 w-full rounded-xl border border-[#DFD2BE] bg-[#F4EBDD]/55 px-4 py-3 text-sm text-[#1E1712] placeholder:text-[#7A6759]/70 focus:border-[#A86D18] focus:bg-[#FBF6EE] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <span className="block text-xs font-semibold tracking-wider text-[#4A3B30] uppercase">
                      Inquiry Type
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {OCCASION_TYPES.map((type) => {
                        const active = occasion === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setOccasion(type)}
                            className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                              active
                                ? "border-[#1E1712] bg-[#1E1712] text-[#FBF6EE]"
                                : "border-[#DFD2BE] bg-[#F4EBDD]/60 text-[#4A3B30] hover:border-[#C88A2E]"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold tracking-wider text-[#4A3B30] uppercase"
                    >
                      Assortment Notes & Preferred Date
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Box count, preferred flavors, custom ribbon color, or Dubai delivery timing..."
                      className="mt-2 w-full rounded-xl border border-[#DFD2BE] bg-[#F4EBDD]/55 px-4 py-3 text-sm text-[#1E1712] placeholder:text-[#7A6759]/70 focus:border-[#A86D18] focus:bg-[#FBF6EE] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="mt-3 text-xs font-medium text-[#9B2C2C]"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <button
                      id="inquiry-submit-btn"
                      type="submit"
                      className="rounded-full bg-[#1E1712] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FBF6EE] uppercase transition-colors hover:bg-[#31241B]"
                    >
                      Prepare Inquiry
                    </button>
                    <a
                      href={whatsappInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#4B6B3C] uppercase hover:underline"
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
