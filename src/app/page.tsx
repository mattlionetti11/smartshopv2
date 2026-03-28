"use client";

import { RecipeCategory } from "@/types";
import RecipeCategoryCard from "@/components/RecipeCategoryCard";
import mealMissions from "@/data/mealMissions.json";

const categories = mealMissions as RecipeCategory[];

// Split into rows of 2 for the grid display (matching iOS 2-column horizontal scroll)
const rows: RecipeCategory[][] = [];
for (let i = 0; i < categories.length; i += 2) {
  rows.push(categories.slice(i, i + 2));
}

export default function HomePage() {
  return (
    <div className="py-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Explore</h1>
      <div className="overflow-x-auto -mx-4 px-4">
        <div className="flex gap-4" style={{ width: "max-content" }}>
          {rows.map((row, ri) => (
            <div key={ri} className="flex flex-col gap-3">
              {row.map((cat) => (
                <RecipeCategoryCard key={cat.id} category={cat} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
