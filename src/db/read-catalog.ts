import type { BodyRegion, Food, Interaction, Nutrient } from "@/data/atlas";
import type { AtlasDatabase } from "@/db/atlas-db";
import type { Composition, PortionRecord, ReferenceValue, RegionalityRecord, SeasonRecord, SourceRecord, SpeciesRecord, BreedRecord } from "@/domain/types";

export type Catalog = {
  nutrients: Nutrient[];
  foods: Food[];
  compositions: Composition[];
  bodyRegions: BodyRegion[];
  interactions: Interaction[];
  knowledgeTopics: Array<{ id: string; title: string; blocks: Array<{ h: string; p: string }> }>;
  glossary: Array<{ term: string; text: string }>;
  sources: SourceRecord[];
  references: ReferenceValue[];
  seasons: SeasonRecord[];
  portions: PortionRecord[];
  regionality: RegionalityRecord[];
  species: SpeciesRecord[];
  breeds: BreedRecord[];
  categories: string[];
  foodGroups: string[];
  fromDatabase: boolean;
};

export async function readCatalog(db: AtlasDatabase): Promise<Catalog> {
  const [nutrientRows, foodRows, compositions, regions, functions, functionLinks, interactionRows, interactionLinks, knowledgeTopics, glossary, sources, references, seasons, portions, regionality, species, breeds] =
    await Promise.all([
      db.nutrients.toArray(),
      db.foods.toArray(),
      db.compositions.toArray(),
      db.bodyRegions.toArray(),
      db.bodyFunctions.toArray(),
      db.functionNutrients.toArray(),
      db.interactions.toArray(),
      db.interactionNutrients.toArray(),
      db.knowledge.toArray(),
      db.glossary.toArray(),
      db.sources.toArray(),
      db.referenceValues.toArray(),
      db.seasons.toArray(),
      db.portions.toArray(),
      db.regionality.toArray(),
      db.species.toArray(),
      db.breeds.toArray(),
    ]);

  const nutrients: Nutrient[] = nutrientRows
    .sort((a, b) => a.position - b.position)
    .map(({ demo: _demo, sourceId: _sourceId, position: _position, ...item }) => item);
  const foods: Food[] = foodRows
    .sort((a, b) => a.position - b.position)
    .map(({ demo: _demo, sourceId: _sourceId, position: _position, ...item }) => item);
  const bodyRegions: BodyRegion[] = regions
    .sort((a, b) => a.position - b.position)
    .map((region) => ({
    id: region.id,
    name: region.name,
    short: region.short,
    image: region.image,
    text: region.text,
    hotspot: { top: region.hotspotTop, left: region.hotspotLeft },
    functions: functions
      .filter((item) => item.regionId === region.id)
      .sort((a, b) => a.position - b.position)
      .map((item) => ({
        id: item.id,
        name: item.name,
        text: item.text,
        nutrientSlugs: functionLinks
          .filter((link) => link.functionId === item.id)
          .sort((a, b) => a.position - b.position)
          .map((link) => link.nutrientSlug),
      })),
  }));
  const interactions: Interaction[] = interactionRows
    .sort((a, b) => a.position - b.position)
    .map((item) => ({
    id: item.id,
    title: item.title,
    mechanism: item.mechanism,
    evidence: item.evidence,
    nutrientSlugs: interactionLinks
      .filter((link) => link.interactionId === item.id)
      .sort((a, b) => a.position - b.position)
      .map((link) => link.nutrientSlug),
  }));

  return {
    nutrients,
    foods,
    compositions: compositions.map(({ id: _id, ...item }) => item),
    bodyRegions,
    interactions,
    knowledgeTopics: knowledgeTopics.sort((a, b) => a.position - b.position).map(({ position: _position, ...item }) => item),
    glossary,
    sources,
    references: references.map(({ id: _id, ...item }) => item),
    seasons: seasons.map(({ id: _id, ...item }) => item),
    portions: portions.map(({ id: _id, ...item }) => item),
    regionality: regionality.map(({ id: _id, ...item }) => item),
    species,
    breeds,
    categories: [...new Set(nutrients.map((item) => item.category))],
    foodGroups: [...new Set(foods.map((item) => item.group))],
    fromDatabase: true,
  };
}
