import type { RegionalityRecord } from "@/domain/types";

export function foodsForRegion<T extends { slug: string }>(
  foods: T[],
  regionality: RegionalityRecord[],
  mode: "europe" | "austria",
) {
  if (mode !== "austria") return foods;
  const produced = new Set(
    regionality.filter((item) => item.producedInAustria === true && item.sourceId).map((item) => item.foodSlug),
  );
  return foods.filter((food) => produced.has(food.slug));
}

