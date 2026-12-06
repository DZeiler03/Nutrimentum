export type MassUnit = "g" | "mg" | "µg";

export type ReferenceGroup = "adult" | "youth" | "child" | "pregnancy" | "lactation";

export type ReferenceKind = "recommended" | "estimated" | "adequate" | "guideline" | "ul";

export type RegionMode = "europe" | "austria";

export type Composition = {
  foodSlug: string;
  nutrientSlug: string;
  amountPer100g: number | null;
  unit: MassUnit | null;
  preparation: string;
  ediblePercent: number | null;
  sourceId?: string | null;
  measurement?: string | null;
};

export type ReferenceValue = {
  nutrientSlug: string;
  group: ReferenceGroup;
  ageMin: number | null;
  ageMax: number | null;
  kind: ReferenceKind;
  value: number | null;
  valueMin: number | null;
  valueMax: number | null;
  unit: MassUnit;
  sourceId: string;
  validFrom: string;
  validTo: string | null;
  version: string;
  sex?: "female" | "male" | "any" | null;
  basis?: "absolute" | "per-kg" | "per-cm";
};

export type SourceRecord = {
  id: string;
  title: string;
  publisher: string;
  url: string | null;
  license: string;
  attribution: string;
  accessedOn: string;
};

export type SeasonRecord = {
  foodSlug: string;
  region: RegionMode;
  month: number;
  group: string;
  freshness: "harvest" | "stored";
  production: "open" | "protected" | "unknown";
  sourceId?: string | null;
};

export type PortionRecord = {
  foodSlug: string;
  label: string;
  grams: number | null;
  sourceId?: string | null;
};

export type RegionalityRecord = {
  foodSlug: string;
  originRegion: string | null;
  establishedInEurope: boolean | null;
  cultivableInAustria: boolean | null;
  producedInAustria: boolean | null;
  producedInEurope: boolean | null;
  productionMethod: string | null;
  wildOrCultivated: "wild" | "cultivated" | null;
  sourceId: string | null;
};

export type SpeciesRecord = {
  id: string;
  foodSlug: string;
  scientificName: string;
  kind: "plant" | "animal" | "fungus" | null;
  sourceId: string;
};

export type BreedRecord = {
  id: string;
  foodSlug: string;
  name: string;
  kind: "breed" | "cultivar";
  originRegion: string | null;
  sourceId: string;
};
