"use client";

import { createContext, useContext, useMemo, ReactNode } from "react";
import { Ingredient } from "@/types";
import ingredientsData from "@/data/ingredients.json";

interface IngredientContextType {
  ingredientsById: Record<string, Ingredient>;
  ingredient: (id: string) => Ingredient | undefined;
  ingredients: (ids: string[]) => Ingredient[];
}

const IngredientContext = createContext<IngredientContextType | null>(null);

export function IngredientProvider({ children }: { children: ReactNode }) {
  const ingredientsById = useMemo(() => {
    const map: Record<string, Ingredient> = {};
    for (const ing of ingredientsData as Ingredient[]) {
      map[ing.id] = ing;
    }
    return map;
  }, []);

  const ingredient = (id: string) => ingredientsById[id];
  const ingredients = (ids: string[]) =>
    ids.map((id) => ingredientsById[id]).filter(Boolean);

  return (
    <IngredientContext.Provider
      value={{ ingredientsById, ingredient, ingredients }}
    >
      {children}
    </IngredientContext.Provider>
  );
}

export function useIngredients() {
  const ctx = useContext(IngredientContext);
  if (!ctx)
    throw new Error("useIngredients must be used within IngredientProvider");
  return ctx;
}
