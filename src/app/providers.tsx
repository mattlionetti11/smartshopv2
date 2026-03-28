"use client";

import { ReactNode } from "react";
import { CartProvider } from "@/stores/CartContext";
import { RecipeProvider } from "@/stores/RecipeContext";
import { IngredientProvider } from "@/stores/IngredientContext";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import FloatingCartPill from "@/components/FloatingCartPill";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <IngredientProvider>
      <RecipeProvider>
        <CartProvider>
          <TopBar />
          <main className="pt-14 pb-16 max-w-lg mx-auto w-full px-4">
            {children}
          </main>
          <FloatingCartPill />
          <BottomNav />
        </CartProvider>
      </RecipeProvider>
    </IngredientProvider>
  );
}
