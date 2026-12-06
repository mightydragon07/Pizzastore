"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { pizzas, priceFor, SizeId, Pizza, FREE_DELIVERY_AT, DELIVERY_FEE } from "@/lib/menu";

export interface CartLine {
  id: string;
  size: SizeId;
  qty: number;
}

export interface ResolvedLine extends CartLine {
  key: string;
  pizza: Pizza;
  unit: number;
  total: number;
}

interface CartContextValue {
  lines: ResolvedLine[];
  count: number;
  subtotal: number;
  delivery: number;
  total: number;
  /** Bumps every time something is added, so the nav badge can pulse. */
  addedTick: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (id: string, size: SizeId) => void;
  setQty: (id: string, size: SizeId, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);
const CART_KEY = "orca-pizza-basket";

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [addedTick, setAddedTick] = useState(0);

  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(CART_KEY) || "[]");
      if (Array.isArray(stored)) {
        setRaw(
          stored.filter(
            (l): l is CartLine =>
              l && pizzas.some((p) => p.id === l.id) && ["s", "m", "l"].includes(l.size) && l.qty > 0
          )
        );
      }
    } catch {
      /* ignore corrupt or blocked storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(raw));
    } catch {
      /* storage blocked */
    }
  }, [raw, hydrated]);

  const add = useCallback((id: string, size: SizeId) => {
    setRaw((prev) => {
      const hit = prev.find((l) => l.id === id && l.size === size);
      if (hit) return prev.map((l) => (l === hit ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { id, size, qty: 1 }];
    });
    setAddedTick((t) => t + 1);
  }, []);

  const setQty = useCallback((id: string, size: SizeId, qty: number) => {
    setRaw((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.id === id && l.size === size))
        : prev.map((l) => (l.id === id && l.size === size ? { ...l, qty } : l))
    );
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const lines: ResolvedLine[] = raw.map((l) => {
      const pizza = pizzas.find((p) => p.id === l.id)!;
      const unit = priceFor(pizza, l.size);
      return { ...l, key: `${l.id}-${l.size}`, pizza, unit, total: unit * l.qty };
    });
    const subtotal = lines.reduce((s, l) => s + l.total, 0);
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_AT ? 0 : DELIVERY_FEE;
    return {
      lines,
      count,
      subtotal,
      delivery,
      total: subtotal + delivery,
      addedTick,
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      add,
      setQty,
      clear: () => setRaw([]),
    };
  }, [raw, addedTick, isOpen, add, setQty]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
