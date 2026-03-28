"use client";

import Link from "next/link";
import { useCart } from "@/stores/CartContext";
import { usePathname } from "next/navigation";

export default function FloatingCartPill() {
  const cart = useCart();
  const pathname = usePathname();

  if (cart.count === 0 || pathname === "/cart") return null;

  return (
    <Link
      href="/cart"
      className="fixed bottom-16 left-1/2 -translate-x-1/2 bg-[#008c5a] text-white px-5 py-2.5 rounded-full shadow-lg z-40 flex items-center gap-2 hover:bg-[#007a4e] transition-colors"
    >
      <span className="text-sm">🛒</span>
      <span className="font-medium text-sm">
        {cart.totalItems} item{cart.totalItems !== 1 ? "s" : ""} &middot; $
        {cart.totalPrice.toFixed(2)}
      </span>
    </Link>
  );
}
