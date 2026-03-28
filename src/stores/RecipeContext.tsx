"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { Recipe, RecipeCategory, Ingredient } from "@/types";
import recipesData from "@/data/recipes.json";

const RecipeContext = createContext<ReturnType<typeof useRecipeStore> | null>(
  null
);

function useRecipeStore() {
  const [recipes, setRecipes] = useState<Recipe[]>(recipesData as Recipe[]);

  const recipesForCategory = useCallback(
    (category: RecipeCategory): Recipe[] => {
      return recipes.filter((r) =>
        r.mealMissions.some(
          (m) => m.toLowerCase() === category.title.toLowerCase()
        )
      );
    },
    [recipes]
  );

  const recipeById = useCallback(
    (id: string): Recipe | undefined => {
      return recipes.find((r) => r.id === id);
    },
    [recipes]
  );

  const recipeContainingAll = useCallback(
    (ingredientIds: Set<string>): Recipe | undefined => {
      return recipes.find((r) => {
        const recipeSet = new Set(r.ingredientIds);
        for (const id of ingredientIds) {
          if (!recipeSet.has(id)) return false;
        }
        return true;
      });
    },
    [recipes]
  );

  const createCustomizedRecipe = useCallback(
    (
      base: Recipe,
      selectedIngredientIds: Set<string>,
      ingredientsById: Record<string, Ingredient>
    ): Recipe => {
      const mergedIds = new Set([...base.ingredientIds, ...selectedIngredientIds]);
      const newId = `rec-custom-${Date.now()}`;

      // Generate smart title from selected ingredients
      const selectedNames = [...selectedIngredientIds]
        .map((id) => ingredientsById[id]?.name)
        .filter(Boolean)
        .slice(0, 2);
      const title = selectedNames.length
        ? `${selectedNames.join(" & ")} ${base.title}`
        : `Custom ${base.title}`;

      const newRecipe: Recipe = {
        ...base,
        id: newId,
        title,
        ingredientIds: [...mergedIds],
      };

      setRecipes((prev) => [...prev, newRecipe]);
      return newRecipe;
    },
    []
  );

  return {
    recipes,
    recipesForCategory,
    recipeById,
    recipeContainingAll,
    createCustomizedRecipe,
  };
}

export function RecipeProvider({ children }: { children: ReactNode }) {
  const store = useRecipeStore();
  return (
    <RecipeContext.Provider value={store}>{children}</RecipeContext.Provider>
  );
}

export function useRecipes() {
  const ctx = useContext(RecipeContext);
  if (!ctx) throw new Error("useRecipes must be used within RecipeProvider");
  return ctx;
}
