import type { DiaryEntry, MealType } from "@/stores/diary";

const mealLabel: Record<MealType, string> = {
  breakfast: "Frühstück",
  lunch: "Mittagessen",
  dinner: "Abendessen",
  snack: "Zwischenmahlzeit",
};

function cell(value: string) {
  return `"${value.replaceAll('"', '""')}"`;
}

export function diaryToCsv(entries: DiaryEntry[], foodName: (slug: string) => string, known: (entry: DiaryEntry) => boolean) {
  const header = "datum,mahlzeit,lebensmittel,gramm,zusammensetzung";
  const lines = [...entries]
    .sort((a, b) => a.date.localeCompare(b.date) || a.meal.localeCompare(b.meal))
    .map((entry) =>
      [
        entry.date,
        cell(mealLabel[entry.meal]),
        cell(foodName(entry.foodSlug)),
        String(entry.grams),
        known(entry) ? "vorhanden" : "nicht hinterlegt",
      ].join(","),
    );
  return [header, ...lines].join("\n");
}
