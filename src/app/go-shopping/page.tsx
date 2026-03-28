"use client";

import Link from "next/link";
import BrandFooter from "@/components/BrandFooter";

export default function GoShoppingPage() {
  return (
    <div className="py-4 flex flex-col items-center text-center">
      <div className="mt-8 mb-6">
        <span className="text-6xl">🎉</span>
      </div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        You&apos;re Done!
      </h1>
      <p className="text-gray-500 mb-8">
        Your shopping list is ready. How would you like to get it?
      </p>

      <div className="w-48 h-48 bg-gray-100 rounded-2xl flex items-center justify-center mb-8 border border-gray-200">
        <div className="text-center">
          <span className="text-4xl block mb-1">📱</span>
          <span className="text-xs text-gray-400">QR Code</span>
        </div>
      </div>

      <div className="flex gap-3 w-full">
        <Link
          href="/go-shopping/text-me"
          className="flex-1 bg-[#008c5a] text-white py-3 rounded-full font-semibold text-center hover:bg-[#007a4e] transition-colors"
        >
          Text Me
        </Link>
        <Link
          href="/go-shopping/print-out"
          className="flex-1 border-2 border-[#008c5a] text-[#008c5a] py-3 rounded-full font-semibold text-center hover:bg-[#008c5a]/5 transition-colors"
        >
          Print Out
        </Link>
      </div>

      <BrandFooter />
    </div>
  );
}
