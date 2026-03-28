"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/stores/CartContext";
import RecipeCartRow from "@/components/RecipeCartRow";

export default function CartPage() {
  const cart = useCart();
  const router = useRouter();

  return (
    <div className="py-4">
      <button
        onClick={() => router.back()}
        className="text-[#008c5a] text-sm mb-3 hover:underline"
      >
        ← Back
      </button>
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Your Cart</h1>

      {cart.count === 0 ? (
        <div className="text-center py-12">
          <span className="text-4xl mb-3 block">🛒</span>
          <p className="text-gray-500">Your cart is empty</p>
          <Link
            href="/"
            className="text-[#008c5a] text-sm mt-2 inline-block hover:underline"
          >
            Start exploring recipes
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {cart.items.map((recipe) => (
              <div key={recipe.id} className="relative">
                <RecipeCartRow recipe={recipe} />
                <button
                  onClick={() => cart.remove(recipe)}
                  className="absolute top-2 right-2 text-red-400 hover:text-red-600 text-xs"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-xl">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-gray-600">
                {cart.totalItems} item{cart.totalItems !== 1 ? "s" : ""} ·{" "}
                {cart.ingredientCount} ingredients
              </span>
              <span className="font-bold text-lg">
                ${cart.totalPrice.toFixed(2)}
              </span>
            </div>
          </div>

          <Link
            href="/go-shopping"
            className="block mt-4 w-full bg-[#008c5a] text-white py-3 rounded-full font-semibold text-center hover:bg-[#007a4e] transition-colors"
          >
            Let&apos;s Shop!
          </Link>
        </>
      )}
    </div>
  );
}
