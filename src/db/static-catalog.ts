import { bodyRegions, glossary, interactions, knowledgeTopics, nutrients } from "@/data/atlas";
import { additionalNutrients } from "@/data/nutrient-catalog";
import { mergedCompositions, mergedFoods, mergedPortions, usdaSource } from "@/data/sourced-foods";
import type { Catalog } from "@/db/read-catalog";

export function staticCatalog(): Catalog {
  const allNutrients = [...nutrients, ...additionalNutrients];
  const foods = mergedFoods();
  return {
    nutrients: allNutrients,
    foods,
    compositions: mergedCompositions(),
    bodyRegions,
    interactions,
    knowledgeTopics,
    glossary,
    sources: [usdaSource],
    references: [],
    seasons: [],
    portions: mergedPortions(),
    regionality: [],
    species: [],
    breeds: [],
    categories: [...new Set(allNutrients.map((item) => item.category))],
    foodGroups: [...new Set(foods.map((item) => item.group))],
    fromDatabase: false,
  };
}
