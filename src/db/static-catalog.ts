import { bodyRegions, foods, glossary, interactions, knowledgeTopics, nutrients } from "@/data/atlas";
import { additionalNutrients } from "@/data/nutrient-catalog";
import type { Catalog } from "@/db/read-catalog";
import type { Composition } from "@/domain/types";

const compositions: Composition[] = foods.flatMap((food) =>
  food.nutrientSlugs.map((nutrientSlug) => ({
    foodSlug: food.slug,
    nutrientSlug,
    amountPer100g: null,
    unit: null,
    preparation: "unspecified",
    ediblePercent: null,
  })),
);

export function staticCatalog(): Catalog {
  const allNutrients = [...nutrients, ...additionalNutrients];
  return {
    nutrients: allNutrients,
    foods,
    compositions,
    bodyRegions,
    interactions,
    knowledgeTopics,
    glossary,
    sources: [],
    references: [],
    seasons: [],
    portions: [],
    categories: [...new Set(allNutrients.map((item) => item.category))],
    foodGroups: [...new Set(foods.map((item) => item.group))],
    fromDatabase: false,
  };
}
