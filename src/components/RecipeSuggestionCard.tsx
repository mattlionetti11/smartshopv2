"use client";

import { Recipe } from "@/types";
import { useCart } from "@/stores/CartContext";

export default function RecipeSuggestionCard({
  recipe,
  isSelected,
  onSelect,
}: {
  recipe: Recipe;
  isSelected: boolean;
  onSelect: (recipe: Recipe) => void;
}) {
  const cart = useCart();
  const qty = cart.quantity(recipe);
  const inCart = qty > 0;

  return (
    <button
      onClick={() => onSelect(recipe)}
      className={`flex-shrink-0 w-[220px] rounded-2xl overflow-hidden shadow-sm border-2 transition-all text-left ${
        isSelected
          ? "border-[#008c5a] shadow-md"
          : inCart
          ? "border-blue-400"
          : "border-gray-100 hover:border-gray-200"
      }`}
    >
      <div className="h-32 bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center">
        <span className="text-5xl">🍽️</span>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm text-gray-900 mb-1 line-clamp-2">
          {recipe.title}
        </h3>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>👥 {recipe.servings}</span>
          <span>⏱ {recipe.timeToCook}m</span>
          <span className="text-[#008c5a] font-medium">
            ${recipe.price.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center gap-1 mt-1">
          <span className="text-yellow-500 text-xs">★</span>
          <span className="text-xs text-gray-600">{recipe.ratings}</span>
        </div>
        {inCart && (
          <div className="mt-2 flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                cart.removeOne(recipe);
              }}
              className="w-6 h-6 rounded-full bg-gray-200 text-gray-700 text-sm flex items-center justify-center hover:bg-gray-300"
            >
              −
            </button>
            <span className="text-sm font-medium">{qty}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                cart.add(recipe);
              }}
              className="w-6 h-6 rounded-full bg-[#008c5a] text-white text-sm flex items-center justify-center hover:bg-[#007a4e]"
            >
              +
            </button>
          </div>
        )}
      </div>
    </button>
  );
}
