import assert from "node:assert/strict";
import test from "node:test";
import { foodsForRegion } from "@/domain/region.ts";
import { acceptSeason, filterSeasons } from "@/domain/season.ts";
import type { SeasonRecord } from "@/domain/types.ts";

const records: SeasonRecord[] = [
  { foodSlug: "apfel", region: "europe", month: 9, group: "obst", freshness: "harvest", production: "open" },
  { foodSlug: "apfel", region: "austria", month: 10, group: "obst", freshness: "harvest", production: "open" },
];

test("Monat und Region zeigen nur belegte Sätze", () => {
  assert.deepEqual(
    filterSeasons(records, { month: 9, regionMode: "europe", group: "alle" }).map((item) => item.foodSlug),
    ["apfel"],
  );
  assert.equal(filterSeasons(records, { month: 9, regionMode: "austria", group: "alle" }).length, 0);
  assert.equal(filterSeasons([], { month: 6, regionMode: "europe", group: "alle" }).length, 0);
  assert.equal(filterSeasons(records, { month: 10, regionMode: "austria", group: "gemuese" }).length, 0);
});

test("Österreich zeigt nur belegte Produktion", () => {
  const foods = [{ slug: "lachs" }, { slug: "karotte" }];
  assert.deepEqual(foodsForRegion(foods, [], "austria"), []);
  assert.equal(foodsForRegion(foods, [], "europe")[0]?.slug, "lachs");
  const regionality = [{ foodSlug: "karotte", originRegion: null, establishedInEurope: null, cultivableInAustria: null, producedInAustria: true, producedInEurope: null, productionMethod: null, wildOrCultivated: null, sourceId: "quelle" }];
  assert.deepEqual(foodsForRegion(foods, regionality, "austria").map((item) => item.slug), ["karotte"]);
});

test("Saison ohne Quelle wird abgelehnt", () => {
  assert.equal(acceptSeason({ sourceId: null }).ok, false);
  assert.equal(acceptSeason({ sourceId: "saison-quelle" }).ok, true);
});
