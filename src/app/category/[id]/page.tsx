"use client";

import { use, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { RecipeCategory, Recipe } from "@/types";
import { useRecipes } from "@/stores/RecipeContext";
import { useIngredients } from "@/stores/IngredientContext";
import { useCart } from "@/stores/CartContext";
import RecipeSuggestionCard from "@/components/RecipeSuggestionCard";
import BuildingBlocksSelector from "@/components/BuildingBlocksSelector";
import mealMissions from "@/data/mealMissions.json";

const categories = mealMissions as RecipeCategory[];

export default function CategorySuggestionsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const category = categories.find((c) => c.id === id);
  const { recipesForCategory, recipeContainingAll, createCustomizedRecipe } =
    useRecipes();
  const { ingredientsById } = useIngredients();
  const cart = useCart();
  const router = useRouter();

  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<
    Record<number, Set<string>>
  >({});

  const recipes = category ? recipesForCategory(category) : [];

  const handleSelect = useCallback((recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setSelectedOptions({});
  }, []);

  const handleToggle = useCallback(
    (blockIndex: number, ingredientId: string) => {
      setSelectedOptions((prev) => {
        const current = new Set(prev[blockIndex] || []);
        if (current.has(ingredientId)) {
          current.delete(ingredientId);
        } else {
          current.add(ingredientId);
        }
        return { ...prev, [blockIndex]: current };
      });
    },
    []
  );

  const allBlocksHaveSelection =
    selectedRecipe?.buildingBlocks &&
    [0, 1, 2].every((i) => (selectedOptions[i]?.size ?? 0) > 0);

  const handleLooksGood = useCallback(() => {
    if (!selectedRecipe) return;

    const allSelectedIds = new Set<string>();
    for (const ids of Object.values(selectedOptions)) {
      for (const id of ids) allSelectedIds.add(id);
    }

    // Try to find existing recipe with these ingredients
    const existing = recipeContainingAll(allSelectedIds);
    if (existing) {
      cart.add(existing);
    } else {
      const customized = createCustomizedRecipe(
        selectedRecipe,
        allSelectedIds,
        ingredientsById
      );
      cart.add(customized);
    }
    router.push("/cart");
  }, [
    selectedRecipe,
    selectedOptions,
    recipeContainingAll,
    createCustomizedRecipe,
    ingredientsById,
    cart,
    router,
  ]);

  if (!category) {
    return (
      <div className="py-8 text-center text-gray-500">Category not found</div>
    );
  }

  return (
    <div className="py-4">
      <button
        onClick={() => router.back()}
        className="text-[#008c5a] text-sm mb-3 hover:underline"
      >
        ← Back
      </button>
      <h1 className="text-2xl font-bold text-gray-900 mb-4">
        {category.title}
      </h1>

      {recipes.length === 0 ? (
        <p className="text-gray-500 text-sm">
          No recipes found for this category yet.
        </p>
      ) : (
        <>
          <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">
            Suggested Recipes
          </h2>
          <div className="overflow-x-auto -mx-4 px-4 mb-6">
            <div className="flex gap-3" style={{ width: "max-content" }}>
              {recipes.map((recipe) => (
                <RecipeSuggestionCard
                  key={recipe.id}
                  recipe={recipe}
                  isSelected={selectedRecipe?.id === recipe.id}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          </div>

          {selectedRecipe && (
            <div className="space-y-4">
              {selectedRecipe.buildingBlocks ? (
                <>
                  <BuildingBlocksSelector
                    blocks={selectedRecipe.buildingBlocks}
                    selectedOptions={selectedOptions}
                    onToggle={handleToggle}
                  />
                  {allBlocksHaveSelection && (
                    <button
                      onClick={handleLooksGood}
                      className="w-full bg-[#008c5a] text-white py-3 rounded-full font-semibold hover:bg-[#007a4e] transition-colors"
                    >
                      Looks Good!
                    </button>
                  )}
                </>
              ) : (
                <button
                  onClick={() => {
                    cart.add(selectedRecipe);
                    router.push("/cart");
                  }}
                  className="w-full bg-[#008c5a] text-white py-3 rounded-full font-semibold hover:bg-[#007a4e] transition-colors"
                >
                  Add to Cart
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
