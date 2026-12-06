import Dexie, { type EntityTable } from "dexie";
import { foods, glossary, interactions, knowledgeTopics, nutrients, bodyRegions } from "@/data/atlas";
import { additionalNutrients } from "@/data/nutrient-catalog";
import { acceptComposition } from "@/domain/food-record";
import type { Composition, PortionRecord, ReferenceValue, SeasonRecord, SourceRecord } from "@/domain/types";
import type { DiaryEntry } from "@/stores/diary";
import type { Period, ReferenceGroup, RegionMode, OnboardingStatus, Sex } from "@/stores/profile";

export type NutrientRow = (typeof nutrients)[number] & {
  demo: true;
  sourceId: null;
  position: number;
  dataQuality: "demo" | "missing";
  storageLocations: string[];
};
export type FoodRow = (typeof foods)[number] & { demo: true; sourceId: null; position: number };
export type FunctionNutrientRow = { id?: number; functionId: string; nutrientSlug: string; position: number };
export type InteractionNutrientRow = { id?: number; interactionId: string; nutrientSlug: string; position: number };
export type BodyFunctionRow = { id: string; regionId: string; name: string; text: string; position: number };
export type BodyRegionRow = {
  id: string;
  name: string;
  short: string;
  image: string;
  text: string;
  hotspotTop: string;
  hotspotLeft: string;
  position: number;
};
export type InteractionRow = { id: string; title: string; mechanism: string; evidence: string; demo: true; position: number };
export type KnowledgeRow = (typeof knowledgeTopics)[number] & { position: number };
export type GlossaryRow = (typeof glossary)[number];
export type ProfileRow = {
  id: "local";
  ageYears: number | null;
  referenceGroup: ReferenceGroup;
  sex: Sex | null;
  heightCm: number | null;
  weightKg: number | null;
  regionMode: RegionMode;
  preferredPeriod: Period;
  onboardingStatus: OnboardingStatus;
};
export type DiaryDayRow = { date: string; complete: true };
export type MetaRow = { key: string; value: string };

export class AtlasDatabase extends Dexie {
  nutrients!: EntityTable<NutrientRow, "slug">;
  foods!: EntityTable<FoodRow, "slug">;
  compositions!: EntityTable<Composition & { id?: number }, "id">;
  bodyRegions!: EntityTable<BodyRegionRow, "id">;
  bodyFunctions!: EntityTable<BodyFunctionRow, "id">;
  functionNutrients!: EntityTable<FunctionNutrientRow, "id">;
  interactions!: EntityTable<InteractionRow, "id">;
  interactionNutrients!: EntityTable<InteractionNutrientRow, "id">;
  sources!: EntityTable<SourceRecord, "id">;
  referenceValues!: EntityTable<ReferenceValue & { id?: number }, "id">;
  seasons!: EntityTable<SeasonRecord & { id?: number }, "id">;
  portions!: EntityTable<PortionRecord & { id?: number }, "id">;
  knowledge!: EntityTable<KnowledgeRow, "id">;
  glossary!: EntityTable<GlossaryRow, "term">;
  profile!: EntityTable<ProfileRow, "id">;
  diaryEntries!: EntityTable<DiaryEntry, "id">;
  diaryDays!: EntityTable<DiaryDayRow, "date">;
  meta!: EntityTable<MetaRow, "key">;

  constructor(name: string) {
    super(name);
    this.version(1).stores({
      nutrients: "slug, category",
      foods: "slug, group, austriaEmphasis",
      compositions: "++id, foodSlug, nutrientSlug, preparation",
      bodyRegions: "id",
      bodyFunctions: "id, regionId",
      functionNutrients: "++id, functionId, nutrientSlug",
      interactions: "id",
      interactionNutrients: "++id, interactionId, nutrientSlug",
      sources: "id",
      referenceValues: "++id, nutrientSlug, group, kind, sourceId",
      seasons: "++id, foodSlug, region, month, group",
      portions: "++id, foodSlug",
      knowledge: "id",
      glossary: "term",
      profile: "id",
      diaryEntries: "id, date, foodSlug",
      diaryDays: "date",
      meta: "key",
    });
  }
}

let singleton: AtlasDatabase | null = null;

export function createAtlasDb(name: string) {
  return new AtlasDatabase(name);
}

export function getAtlasDb() {
  if (typeof indexedDB === "undefined") return null;
  singleton ??= new AtlasDatabase("ernaehrungsatlas");
  return singleton;
}

async function upgradeSeed(db: AtlasDatabase) {
  const meta = await db.meta.get("seedVersion");
  if (meta?.value !== "1") return;
  const rows = await db.nutrients.toArray();
  const have = new Set(rows.map((row) => row.slug));
  let position = rows.reduce((max, row) => Math.max(max, row.position ?? 0), -1) + 1;
  const extra = additionalNutrients.filter((item) => !have.has(item.slug));
  if (extra.length > 0) {
    await db.nutrients.bulkPut(
      extra.map((item) => ({
        ...item,
        demo: true as const,
        sourceId: null,
        position: position++,
        dataQuality: "missing" as const,
        storageLocations: item.storageLocations ?? [],
      })),
    );
  }
  await db.meta.put({ key: "seedVersion", value: "2" });
}

export async function seedIfEmpty(db: AtlasDatabase) {
  await db.transaction(
    "rw",
    [db.nutrients, db.foods, db.compositions, db.bodyRegions, db.bodyFunctions, db.functionNutrients, db.interactions, db.interactionNutrients, db.knowledge, db.glossary, db.meta],
    async () => {
      if (await db.meta.get("seedVersion")) {
        await upgradeSeed(db);
        return;
      }
      await db.nutrients.bulkPut([
        ...nutrients.map((item, position) => ({
          ...item,
          demo: true as const,
          sourceId: null,
          position,
          dataQuality: "demo" as const,
          storageLocations: [] as string[],
        })),
        ...additionalNutrients.map((item, index) => ({
          ...item,
          demo: true as const,
          sourceId: null,
          position: nutrients.length + index,
          dataQuality: "missing" as const,
          storageLocations: item.storageLocations ?? [],
        })),
      ]);
      await db.foods.bulkPut(foods.map((item, position) => ({ ...item, demo: true as const, sourceId: null, position })));
      const compositionRows = foods.flatMap((food) =>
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
      for (const row of compositionRows) {
        if (!acceptComposition(row).ok) throw new Error("Demo-Zusammensetzung enthält einen Wert ohne Quelle.");
      }
      await db.compositions.bulkAdd(compositionRows);
      await db.bodyRegions.bulkPut(
        bodyRegions.map((region, position) => ({
          id: region.id,
          name: region.name,
          short: region.short,
          image: region.image,
          text: region.text,
          hotspotTop: region.hotspot.top,
          hotspotLeft: region.hotspot.left,
          position,
        })),
      );
      await db.bodyFunctions.bulkPut(
        bodyRegions.flatMap((region) =>
          region.functions.map((item, position) => ({
            id: item.id,
            regionId: region.id,
            name: item.name,
            text: item.text,
            position,
          })),
        ),
      );
      await db.functionNutrients.bulkAdd(
        bodyRegions.flatMap((region) =>
          region.functions.flatMap((item) =>
            item.nutrientSlugs.map((nutrientSlug, position) => ({
              functionId: item.id,
              nutrientSlug,
              position,
            })),
          ),
        ),
      );
      await db.interactions.bulkPut(
        interactions.map((item, position) => ({
          id: item.id,
          title: item.title,
          mechanism: item.mechanism,
          evidence: item.evidence,
          demo: true as const,
          position,
        })),
      );
      await db.interactionNutrients.bulkAdd(
        interactions.flatMap((item) =>
          item.nutrientSlugs.map((nutrientSlug, position) => ({
            interactionId: item.id,
            nutrientSlug,
            position,
          })),
        ),
      );
      await db.knowledge.bulkPut(knowledgeTopics.map((item, position) => ({ ...item, position })));
      await db.glossary.bulkPut(glossary);
      await db.meta.put({ key: "seedVersion", value: "2" });
    },
  );
}
