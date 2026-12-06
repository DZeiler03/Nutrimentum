import { foods, type Food } from "@/data/atlas";
import usda from "@/data/usda-foods.json" with { type: "json" };
import type { Composition, PortionRecord, SourceRecord } from "@/domain/types";

export const usdaSource = usda.source as SourceRecord;

const sourcedFoods = usda.foods as Array<Food & { preparation: string }>;
const sourcedSlugs = new Set(sourcedFoods.map((food) => food.slug));

function withoutRegionalClaim(food: Food): Food {
  return {
    ...food,
    europeNote: "Europäische Etablierung ist nicht mit einer Quelle hinterlegt.",
    austriaNote: "Produktion in Österreich ist nicht belegt.",
    austriaEmphasis: false,
    preparation: "unspecified",
  };
}

export function mergedFoods(): Food[] {
  const bySlug = new Map(sourcedFoods.map((food) => [food.slug, food]));
  const base = foods.map((food) => bySlug.get(food.slug) ?? withoutRegionalClaim(food));
  const extra = sourcedFoods.filter((food) => !foods.some((item) => item.slug === food.slug));
  return [...base, ...extra];
}

export function isSourcedFood(slug: string) {
  return sourcedSlugs.has(slug);
}

export function mergedCompositions(): Composition[] {
  const demo = foods
    .filter((food) => !sourcedSlugs.has(food.slug))
    .flatMap((food) =>
      food.nutrientSlugs.map((nutrientSlug) => ({
        foodSlug: food.slug,
        nutrientSlug,
        amountPer100g: null,
        unit: null,
        preparation: "unspecified",
        ediblePercent: null,
        sourceId: null,
      })),
    );
  return [...demo, ...(usda.compositions as Composition[])];
}

export function mergedPortions(): Array<PortionRecord & { sourceId: string }> {
  return usda.portions as Array<PortionRecord & { sourceId: string }>;
}
