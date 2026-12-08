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
            className="fixed inset-0 z-50 bg-[#1E1712]/50 backdrop-blur-xs"
          />

          <motion.aside
            id="order-request-drawer"
            aria-label="Doobak Tasting Box and Order Request"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[#DFD2BE] bg-[#FBF6EE] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#DFD2BE] px-6 py-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A86D18] uppercase">
                  Doobak Order Request
                </p>
                <h2 className="font-display mt-0.5 text-2xl font-medium text-[#1E1712]">
                  Your Tasting Box ({totalCount})
                </h2>
              </div>
              <button
                id="order-drawer-close-btn"
                type="button"
                aria-label="Close order drawer"
                onClick={() => setIsOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD2BE] bg-[#F4EBDD] text-[#1E1712] hover:border-[#1E1712]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#DFD2BE] bg-[#F4EBDD] text-[#A86D18]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-medium text-[#1E1712]">
                    Your Tasting Box is Empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#7A6759]">
                    Select signature baklava pieces, warm Kunafa, or curated
                    gift boxes from the menu to send a Dubai order request.
                  </p>
                  <a
                    href="#collection"
                    onClick={() => setIsOpen(false)}
                    className="mt-6 rounded-full bg-[#1E1712] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#FBF6EE] uppercase"
                  >
                    Browse Collection
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Fulfillment Toggle */}
                  <div className="grid grid-cols-2 gap-2 rounded-full border border-[#DFD2BE] bg-[#F4EBDD] p-1">
                    {(["Delivery", "Boutique Pickup"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setFulfillment(mode)}
                        className={`rounded-full py-2 text-xs font-semibold transition-colors ${
                          fulfillment === mode
                            ? "bg-[#1E1712] text-[#FBF6EE]"
                            : "text-[#4A3B30]"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>

                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex gap-4 rounded-2xl border border-[#DFD2BE] bg-[#F4EBDD]/55 p-3.5"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#EFE3D0]">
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
                            <h4 className="font-display text-lg leading-tight font-medium text-[#1E1712]">
                              {product.name}
                            </h4>
                            <p className="mt-0.5 text-xs font-medium text-[#A86D18]">
                              {product.priceLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${product.name}`}
                            onClick={() => removeItem(product.id)}
                            className="text-[#7A6759] hover:text-[#9B2C2C]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#DFD2BE] bg-[#FBF6EE]">
                            <button
                              type="button"
                              aria-label={`Decrease ${product.name}`}
                              onClick={() => updateQuantity(product.id, -1)}
                              className="px-2.5 py-1 text-[#1E1712] hover:text-[#A86D18]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[24px] text-center text-xs font-semibold text-[#1E1712]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${product.name}`}
                              onClick={() => updateQuantity(product.id, 1)}
                              className="px-2.5 py-1 text-[#1E1712] hover:text-[#A86D18]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          {product.unitPrice !== null && (
                            <span className="text-xs font-semibold text-[#4A3B30]">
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
              <div className="border-t border-[#DFD2BE] bg-[#F4EBDD]/70 px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold tracking-wider text-[#4A3B30] uppercase">
                    Estimated Priced Total
                  </span>
                  <span className="font-display text-2xl font-semibold text-[#1E1712]">
                    {pricedSubtotal > 0
                      ? `AED ${pricedSubtotal.toFixed(2)}`
                      : "Quote on request"}
                  </span>
                </div>
                {hasPriceOnRequest && (
                  <p className="mt-1 text-[11px] text-[#7A6759]">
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
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#4B6B3C] py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FBF6EE] uppercase transition-colors hover:bg-[#3A542E]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Request via WhatsApp</span>
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#DFD2BE] bg-[#FBF6EE] py-2.5 text-xs font-semibold text-[#1E1712] hover:border-[#1E1712]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#4B6B3C]" />
                          <span>Copied Summary</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={clearItems}
                      className="rounded-full border border-[#DFD2BE] bg-[#FBF6EE] px-4 py-2.5 text-xs font-medium text-[#7A6759] hover:text-[#9B2C2C]"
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
