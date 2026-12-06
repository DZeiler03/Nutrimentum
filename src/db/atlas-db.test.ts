import "fake-indexeddb/auto";
import assert from "node:assert/strict";
import test from "node:test";
import { createAtlasDb, seedIfEmpty } from "@/db/atlas-db.ts";
import { readCatalog } from "@/db/read-catalog.ts";
import { persistDiary, persistProfile, readUser } from "@/db/user-data.ts";

test("Seed bleibt nach erneutem Öffnen lesbar und änderbar", async () => {
  const name = `atlas-${crypto.randomUUID()}`;
  const db = createAtlasDb(name);
  await seedIfEmpty(db);
  await seedIfEmpty(db);
  const created = await db.nutrients.get("vitamin-c");
  assert.equal(created?.name, "Vitamin C");
  assert.equal(created?.demo, true);
  await db.foods.update("karotte", { summary: "Geändert im Test" });
  await db.nutrients.delete("wasser");
  assert.equal(await db.nutrients.get("wasser"), undefined);
  db.close();

  const again = createAtlasDb(name);
  const food = await again.foods.get("karotte");
  assert.equal(food?.summary, "Geändert im Test");
  const catalog = await readCatalog(again);
  assert.equal(catalog.fromDatabase, true);
  assert.equal(catalog.nutrients.some((item) => item.slug === "wasser"), false);
  assert.equal(catalog.bodyRegions.find((item) => item.id === "eyes")?.functions[0]?.nutrientSlugs[0], "vitamin-a");
  assert.equal(catalog.compositions.find((item) => item.foodSlug === "karotte" && item.nutrientSlug === "vitamin-c")?.amountPer100g, 5.9);
  assert.equal(catalog.compositions.some((item) => item.amountPer100g !== null && !item.sourceId), false);
  assert.ok(catalog.foods.length >= 100);
  assert.equal(catalog.references.length, 0);
  assert.equal(catalog.seasons.length, 0);
  assert.equal(catalog.nutrients.some((item) => item.slug === "vitamin-b1" && item.dataQuality === "missing"), true);
  await again.delete();
});

test("eine ältere Saat bekommt fehlende Nährstoffe ohne Mengen", async () => {
  const name = `upgrade-${crypto.randomUUID()}`;
  const db = createAtlasDb(name);
  await db.nutrients.put({
    slug: "vitamin-c",
    name: "Vitamin C",
    category: "Vitamine",
    summary: "alt",
    storageClass: "limited",
    storageNote: "alt",
    regularIntake: "alt",
    demo: true,
    sourceId: null,
    position: 0,
    dataQuality: "demo",
    storageLocations: [],
  });
  await db.meta.put({ key: "seedVersion", value: "1" });
  await seedIfEmpty(db);
  const added = await db.nutrients.get("vitamin-b1");
  const kept = await db.nutrients.get("vitamin-c");
  assert.equal(added?.dataQuality, "missing");
  assert.equal(kept?.summary, "alt");
  assert.equal((await db.meta.get("seedVersion"))?.value, "3");
  await db.delete();
});

test("Profil und Tagebuch überleben einen Neustart der Datenbank", async () => {
  const name = `user-${crypto.randomUUID()}`;
  const db = createAtlasDb(name);
  await persistProfile(db, {
    ageYears: 23,
    referenceGroup: "adult",
    sex: null,
    heightCm: null,
    weightKg: null,
    regionMode: "austria",
    preferredPeriod: "week",
    onboardingStatus: "done",
  });
  await persistDiary(db, {
    entries: [{ id: "e1", date: "2026-12-05", meal: "lunch", foodSlug: "apfel", grams: 150 }],
    completeDays: ["2026-12-05"],
  });
  db.close();
  const again = createAtlasDb(name);
  const user = await readUser(again);
  assert.equal(user.profile?.regionMode, "austria");
  assert.equal(user.diary.entries[0]?.grams, 150);
  assert.deepEqual(user.diary.completeDays, ["2026-12-05"]);
  await persistDiary(again, { entries: [], completeDays: [] });
  const cleared = await readUser(again);
  assert.equal(cleared.diary.entries.length, 0);
  await again.delete();
});
