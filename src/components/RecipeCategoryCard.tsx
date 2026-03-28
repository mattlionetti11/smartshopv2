"use client";

import Link from "next/link";
import { RecipeCategory } from "@/types";
import { getEmoji } from "@/lib/categoryEmojis";

export default function RecipeCategoryCard({
  category,
}: {
  category: RecipeCategory;
}) {
  return (
    <Link
      href={`/category/${encodeURIComponent(category.id)}`}
      className="flex-shrink-0 w-[150px] h-[180px] bg-gray-50 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 hover:shadow-md hover:border-[#008c5a]/30 transition-all"
    >
      <span className="text-4xl">{getEmoji(category.title)}</span>
      <span className="text-sm font-medium text-gray-800 text-center px-3 leading-tight">
        {category.title}
      </span>
    </Link>
  );
}
