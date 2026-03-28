"use client";

import Link from "next/link";
import { Recipe } from "@/types";
import { useCart } from "@/stores/CartContext";
import { useIngredients } from "@/stores/IngredientContext";

export default function RecipeCartRow({ recipe }: { recipe: Recipe }) {
  const cart = useCart();
  const { ingredients: getIngredients } = useIngredients();
  const qty = cart.quantity(recipe);
  const lineTotal = qty * recipe.price;

  const ingredientNames = getIngredients(recipe.ingredientIds)
    .map((i) => i.name)
    .join(", ");
  const truncatedIngredients =
    ingredientNames.length > 80
      ? ingredientNames.slice(0, 80) + "…"
      : ingredientNames;

  return (
    <div className="flex gap-3 p-3 bg-white rounded-xl border border-gray-100">
      <div className="w-14 h-14 bg-gradient-to-br from-orange-100 to-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
        <span className="text-2xl">🍽️</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-sm text-gray-900 line-clamp-1">
            {recipe.title}
          </h3>
          <Link
            href={`/cart/edit/${recipe.id}`}
            className="text-gray-400 hover:text-[#008c5a] text-sm flex-shrink-0"
          >
            ✏️
          </Link>
        </div>
        <div className="text-xs text-gray-500 mt-0.5">
          {recipe.servings} servings · {recipe.macros.calories} cal ·
          ${recipe.price.toFixed(2)}/ea
        </div>
        <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
          {truncatedIngredients}
        </p>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => cart.removeOne(recipe)}
              className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 text-sm flex items-center justify-center hover:bg-gray-200"
            >
              −
            </button>
            <span className="text-sm font-medium w-4 text-center">{qty}</span>
            <button
              onClick={() => cart.add(recipe)}
              className="w-6 h-6 rounded-full bg-[#008c5a] text-white text-sm flex items-center justify-center hover:bg-[#007a4e]"
            >
              +
            </button>
          </div>
          <span className="text-sm font-semibold text-gray-900">
            ${lineTotal.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
