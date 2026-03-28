export interface Macros {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Ingredient {
  id: string;
  name: string;
  cost: number;
  macros: Macros;
  allergen: string | null;
  photo: string | null;
}

export interface Filters {
  cuisine: string[];
  dietaryAllergens: string[];
  course: string[];
  time: string[];
}

export interface BuildingBlocks {
  buildingBlock1: string;
  buildingBlock2: string;
  buildingBlock3: string;
  bb1Substitutions: string[];
  bb2Substitutions: string[];
  bb3Substitutions: string[];
}

export interface Recipe {
  id: string;
  title: string;
  ingredientIds: string[];
  price: number;
  servings: number;
  timeToCook: number;
  photo: string | null;
  ratings: number;
  mealMissions: string[];
  macros: Macros;
  filters: Filters;
  tags: string[];
  buildingBlocks: BuildingBlocks | null;
}

export interface RecipeCategory {
  id: string;
  title: string;
  systemImage: string;
  mode: string;
}

export interface CartLine {
  recipe: Recipe;
  qty: number;
}

export interface MealMissionMapping {
  phrase: string;
  mapsTo: string;
  weight: number;
}

export interface NLPResult {
  id: string;
  mission: string;
  score: number;
}
