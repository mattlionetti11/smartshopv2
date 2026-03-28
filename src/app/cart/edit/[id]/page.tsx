"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { useRecipes } from "@/stores/RecipeContext";
import { useIngredients } from "@/stores/IngredientContext";
import { useCart } from "@/stores/CartContext";

export default function RecipeCartEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { recipeById } = useRecipes();
  const { ingredients: getIngredients } = useIngredients();
  const cart = useCart();
  const router = useRouter();

  const recipe = recipeById(id);
  const [haveIds, setHaveIds] = useState<Set<string>>(new Set());

  if (!recipe) {
    return (
      <div className="py-8 text-center text-gray-500">Recipe not found</div>
    );
  }

  const ingredients = getIngredients(recipe.ingredientIds);

  const toggleHave = (ingId: string) => {
    setHaveIds((prev) => {
      const next = new Set(prev);
      if (next.has(ingId)) next.delete(ingId);
      else next.add(ingId);
      return next;
    });
  };

  return (
    <div className="py-4">
      <button
        onClick={() => router.back()}
        className="text-[#008c5a] text-sm mb-3 hover:underline"
      >
        ← Back
      </button>

      <div className="bg-gradient-to-br from-orange-100 to-amber-50 rounded-2xl h-40 flex items-center justify-center mb-4">
        <span className="text-6xl">🍽️</span>
      </div>

      <h1 className="text-2xl font-bold text-gray-900">{recipe.title}</h1>
      <div className="flex items-center gap-3 text-sm text-gray-500 mt-1 mb-4">
        <span>👥 {recipe.servings} servings</span>
        <span>⏱ {recipe.timeToCook}m</span>
        <span>{recipe.macros.calories} cal</span>
        <span className="text-[#008c5a] font-medium">
          ${recipe.price.toFixed(2)}
        </span>
      </div>

      <h2 className="font-semibold text-gray-800 mb-2">Ingredients</h2>
      <div className="space-y-2">
        {ingredients.map((ing) => {
          const have = haveIds.has(ing.id);
          return (
            <div
              key={ing.id}
              onClick={() => toggleHave(ing.id)}
              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                have
                  ? "bg-gray-50 border-gray-200"
                  : "bg-white border-gray-100"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs ${
                    have
                      ? "bg-[#008c5a] border-[#008c5a] text-white"
                      : "border-gray-300"
                  }`}
                >
                  {have && "✓"}
                </span>
                <div>
                  <span
                    className={`text-sm ${
                      have ? "line-through text-gray-400" : "text-gray-900"
                    }`}
                  >
                    {ing.name}
                  </span>
                  {ing.allergen && (
                    <span className="ml-2 text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full font-medium">
                      {ing.allergen}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right text-xs text-gray-500">
                <div>${ing.cost.toFixed(2)}</div>
                <div>{ing.macros.protein}g protein</div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={() => {
          cart.remove(recipe);
          router.push("/cart");
        }}
        className="w-full mt-6 py-3 rounded-full border-2 border-red-400 text-red-500 font-semibold hover:bg-red-50 transition-colors"
      >
        Remove from Cart
      </button>
    </div>
  );
}
