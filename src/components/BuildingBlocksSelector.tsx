"use client";

import { BuildingBlocks } from "@/types";
import { useIngredients } from "@/stores/IngredientContext";

interface Props {
  blocks: BuildingBlocks;
  selectedOptions: Record<number, Set<string>>;
  onToggle: (blockIndex: number, ingredientId: string) => void;
}

export default function BuildingBlocksSelector({
  blocks,
  selectedOptions,
  onToggle,
}: Props) {
  const { ingredient } = useIngredients();

  const blockGroups = [
    { label: blocks.buildingBlock1, ids: blocks.bb1Substitutions, index: 0 },
    { label: blocks.buildingBlock2, ids: blocks.bb2Substitutions, index: 1 },
    { label: blocks.buildingBlock3, ids: blocks.bb3Substitutions, index: 2 },
  ];

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-gray-800">Customize Your Recipe</h3>
      {blockGroups.map((group) => (
        <div key={group.index}>
          <span className="inline-block bg-[#228b22] text-white text-xs font-medium px-3 py-1 rounded-full mb-2">
            {group.label}
          </span>
          <div className="flex flex-wrap gap-2">
            {group.ids.map((id) => {
              const ing = ingredient(id);
              if (!ing) return null;
              const selected = selectedOptions[group.index]?.has(id) ?? false;
              return (
                <button
                  key={id}
                  onClick={() => onToggle(group.index, id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    selected
                      ? "bg-[#228b22] text-white border-[#228b22]"
                      : "bg-white text-gray-700 border-gray-300 hover:border-[#228b22]"
                  }`}
                >
                  {ing.name}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
