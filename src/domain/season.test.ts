import assert from "node:assert/strict";
import test from "node:test";
import { orderFoodsForRegion } from "@/domain/region.ts";
import { filterSeasons } from "@/domain/season.ts";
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

test("Österreich blendet europäische Lebensmittel nicht aus", () => {
  const foods = [
    { slug: "lachs", austriaEmphasis: false },
    { slug: "karotte", austriaEmphasis: true },
  ];
  const ordered = orderFoodsForRegion(foods, "austria");
  assert.deepEqual(ordered.map((item) => item.slug).sort(), ["karotte", "lachs"]);
  assert.equal(ordered[0]?.slug, "karotte");
  assert.equal(orderFoodsForRegion(foods, "europe")[0]?.slug, "lachs");
});
