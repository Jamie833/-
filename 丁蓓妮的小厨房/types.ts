export interface RecipeIngredient {
  name: string;
  amount: string;
}

export interface Recipe {
  name: string;
  description: string;
  cookingTime: string;
  difficulty: string; // e.g., "简单", "中等", "困难"
  mainIngredients: RecipeIngredient[];
  seasoningIngredients: RecipeIngredient[];
  steps: string[];
  tips: string;
  calories?: string;
  imageUrl?: string;
}