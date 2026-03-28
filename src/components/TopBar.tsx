"use client";

import Link from "next/link";
import { useCart } from "@/stores/CartContext";

export default function TopBar() {
  const cart = useCart();

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-100 z-50">
      <div className="max-w-lg mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-[#008c5a] font-bold text-lg">SmartShop</span>
        </div>
        <Link
          href="/cart"
          className="relative flex items-center gap-1 text-gray-700 hover:text-[#008c5a] transition-colors"
        >
          <span className="text-xl">🛒</span>
          {cart.count > 0 && (
            <span className="absolute -top-1 -right-2 bg-[#008c5a] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {cart.totalItems}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
