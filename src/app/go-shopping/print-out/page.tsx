"use client";

import { useRouter } from "next/navigation";
import BrandFooter from "@/components/BrandFooter";

export default function PrintOutPage() {
  const router = useRouter();

  return (
    <div className="py-4">
      <button
        onClick={() => router.back()}
        className="text-[#008c5a] text-sm mb-3 hover:underline"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        Happy Shopping!
      </h1>
      <p className="text-gray-500 text-sm mb-6">
        Use your browser&apos;s print function (Ctrl+P / Cmd+P) to print your
        shopping list. We&apos;ve optimized the layout for paper.
      </p>

      <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 text-center">
        <span className="text-4xl block mb-2">🖨️</span>
        <p className="text-sm text-gray-600">
          Click print or press <kbd className="bg-gray-200 px-1.5 py-0.5 rounded text-xs font-mono">Cmd+P</kbd> to print your list
        </p>
      </div>

      <BrandFooter />
    </div>
  );
}
