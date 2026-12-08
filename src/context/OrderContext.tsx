"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import type { MenuItem } from "@/data/menu";

export interface OrderLineItem {
  product: MenuItem;
  quantity: number;
}

interface OrderContextValue {
  items: OrderLineItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (product: MenuItem) => void;
  updateQuantity: (productId: string, delta: number) => void;
  removeItem: (productId: string) => void;
  clearItems: () => void;
  totalCount: number;
  pricedSubtotal: number;
  hasPriceOnRequest: boolean;
}

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<OrderLineItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = (product: MenuItem) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  };

  const clearItems = () => setItems([]);

  const { totalCount, pricedSubtotal, hasPriceOnRequest } = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    let onRequest = false;

    for (const entry of items) {
      count += entry.quantity;
      if (entry.product.unitPrice === null) {
        onRequest = true;
      } else {
        subtotal += entry.product.unitPrice * entry.quantity;
      }
    }

    return {
      totalCount: count,
      pricedSubtotal: subtotal,
      hasPriceOnRequest: onRequest,
    };
  }, [items]);

  const value: OrderContextValue = {
    items,
    isOpen,
    setIsOpen,
    addItem,
    updateQuantity,
    removeItem,
    clearItems,
    totalCount,
    pricedSubtotal,
    hasPriceOnRequest,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return ctx;
}
