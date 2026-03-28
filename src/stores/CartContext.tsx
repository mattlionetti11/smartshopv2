"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Recipe, CartLine } from "@/types";

interface CartContextType {
  lines: Record<string, CartLine>;
  items: Recipe[];
  count: number;
  totalItems: number;
  totalPrice: number;
  ingredientCount: number;
  quantity: (recipe: Recipe) => number;
  add: (recipe: Recipe) => void;
  removeOne: (recipe: Recipe) => void;
  remove: (recipe: Recipe) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Record<string, CartLine>>({});

  const items = Object.values(lines).map((l) => l.recipe);
  const count = Object.keys(lines).length;
  const totalItems = Object.values(lines).reduce((sum, l) => sum + l.qty, 0);
  const totalPrice = Object.values(lines).reduce(
    (sum, l) => sum + l.qty * l.recipe.price,
    0
  );
  const ingredientCount = new Set(
    Object.values(lines).flatMap((l) => l.recipe.ingredientIds)
  ).size;

  const quantity = useCallback(
    (recipe: Recipe) => lines[recipe.id]?.qty ?? 0,
    [lines]
  );

  const add = useCallback((recipe: Recipe) => {
    setLines((prev) => {
      const existing = prev[recipe.id];
      return {
        ...prev,
        [recipe.id]: { recipe, qty: existing ? existing.qty + 1 : 1 },
      };
    });
  }, []);

  const removeOne = useCallback((recipe: Recipe) => {
    setLines((prev) => {
      const existing = prev[recipe.id];
      if (!existing) return prev;
      if (existing.qty <= 1) {
        const next = { ...prev };
        delete next[recipe.id];
        return next;
      }
      return { ...prev, [recipe.id]: { recipe, qty: existing.qty - 1 } };
    });
  }, []);

  const remove = useCallback((recipe: Recipe) => {
    setLines((prev) => {
      const next = { ...prev };
      delete next[recipe.id];
      return next;
    });
  }, []);

  const clear = useCallback(() => setLines({}), []);

  return (
    <CartContext.Provider
      value={{
        lines,
        items,
        count,
        totalItems,
        totalPrice,
        ingredientCount,
        quantity,
        add,
        removeOne,
        remove,
        clear,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
