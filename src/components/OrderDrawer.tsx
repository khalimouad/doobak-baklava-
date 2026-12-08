"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BRAND_INFO } from "@/data/brand";
import { useOrder } from "@/context/OrderContext";

export function OrderDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    updateQuantity,
    removeItem,
    clearItems,
    totalCount,
    pricedSubtotal,
    hasPriceOnRequest,
  } = useOrder();

  const [fulfillment, setFulfillment] = useState<"Delivery" | "Boutique Pickup">(
    "Delivery"
  );
  const [copied, setCopied] = useState(false);

  const summaryLines = [
    `Doobak Baklava Order Request (${fulfillment})`,
    ...items.map(
      ({ product, quantity }) =>
        `• ${quantity}x ${product.name} (${product.priceLabel})`
    ),
    pricedSubtotal > 0
      ? `Priced items subtotal: AED ${pricedSubtotal.toFixed(2)}`
      : "",
    hasPriceOnRequest ? "Includes Price on Request gift box items." : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappOrderHref = `${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    summaryLines
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryLines);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-[#02060E]/78 backdrop-blur-sm"
          />

          <motion.aside
            id="order-request-drawer"
            aria-label="Doobak Tasting Box and Order Request"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[#D4A847]/28 bg-[#081224] text-[#F6F0E4] shadow-[0_0_64px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#D4A847]/18 px-6 py-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8C46D] uppercase">
                  Doobak Order Request
                </p>
                <h2 className="font-display mt-0.5 text-2xl font-medium text-[#F6F0E4]">
                  Your Tasting Box ({totalCount})
                </h2>
              </div>
              <button
                id="order-drawer-close-btn"
                type="button"
                aria-label="Close order drawer"
                onClick={() => setIsOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4A847]/28 bg-[#101E38] text-[#F6F0E4] transition-colors hover:border-[#F3D58D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4A847]/30 bg-[#101E38] text-[#F3D58D]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-medium text-[#F6F0E4]">
                    Your Tasting Box is Empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#8F99AD]">
                    Select signature baklava pieces, warm Kunafa, or curated
                    gift boxes from the menu to send a Dubai order request.
                  </p>
                  <a
                    href="#collection"
                    onClick={() => setIsOpen(false)}
                    className="btn-gold-foil mt-6 rounded-full border border-[#F3D58D]/50 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#060D1A] uppercase"
                  >
                    Browse Collection
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Fulfillment Toggle */}
                  <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#D4A847]/24 bg-[#050C18] p-1">
                    {(["Delivery", "Boutique Pickup"] as const).map((mode) => {
                      const isActive = fulfillment === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setFulfillment(mode)}
                          className={`rounded-lg py-2 text-xs font-semibold transition-all ${
                            isActive
                              ? "tab-gold-active"
                              : "border border-transparent text-[#9AA6BD] hover:text-[#F6F0E4]"
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>

                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex gap-4 rounded-2xl border border-[#D4A847]/20 bg-[#101E38]/90 p-3.5"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#071020] ring-1 ring-[#D4A847]/20">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-display text-lg leading-tight font-medium text-[#F6F0E4]">
                              {product.name}
                            </h4>
                            <p className="mt-0.5 text-xs font-medium text-[#F3D58D]">
                              {product.priceLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${product.name}`}
                            onClick={() => removeItem(product.id)}
                            className="text-[#8F99AD] transition-colors hover:text-[#FCA5A5]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#D4A847]/25 bg-[#071020]">
                            <button
                              type="button"
                              aria-label={`Decrease ${product.name}`}
                              onClick={() => updateQuantity(product.id, -1)}
                              className="px-2.5 py-1 text-[#F6F0E4] hover:text-[#F3D58D]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[24px] text-center text-xs font-semibold text-[#F6F0E4]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${product.name}`}
                              onClick={() => updateQuantity(product.id, 1)}
                              className="px-2.5 py-1 text-[#F6F0E4] hover:text-[#F3D58D]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          {product.unitPrice !== null && (
                            <span className="text-xs font-semibold text-[#C7C0B3]">
                              AED {(product.unitPrice * quantity).toFixed(2)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {items.length > 0 && (
              <div className="border-t border-[#D4A847]/20 bg-[#0B172C] px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold tracking-wider text-[#C7C0B3] uppercase">
                    Estimated Priced Total
                  </span>
                  <span className="font-display text-2xl font-semibold text-[#F3D58D]">
                    {pricedSubtotal > 0
                      ? `AED ${pricedSubtotal.toFixed(2)}`
                      : "Quote on request"}
                  </span>
                </div>
                {hasPriceOnRequest && (
                  <p className="mt-1 text-[11px] text-[#8F99AD]">
                    Includes custom Gift Box items confirmed directly by our
                    Dubai team.
                  </p>
                )}

                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    id="order-whatsapp-send-btn"
                    href={whatsappOrderHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#7FB069]/40 bg-[#2F5A34] py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F6F0E4] uppercase transition-colors hover:bg-[#3B6E41]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Request via WhatsApp</span>
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#D4A847]/26 bg-[#101E38] py-2.5 text-xs font-semibold text-[#F6F0E4] transition-colors hover:border-[#F3D58D]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#7FB069]" />
                          <span>Copied Summary</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#F3D58D]" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={clearItems}
                      className="rounded-full border border-[#D4A847]/26 bg-[#101E38] px-4 py-2.5 text-xs font-medium text-[#8F99AD] transition-colors hover:text-[#FCA5A5]"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
