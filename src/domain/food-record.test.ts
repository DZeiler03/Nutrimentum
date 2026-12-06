import assert from "node:assert/strict";
import test from "node:test";
import { acceptComposition } from "@/domain/food-record.ts";

test("fehlende Menge bleibt erlaubt, eine Zahl ohne Quelle nicht", () => {
  assert.equal(acceptComposition({ amountPer100g: null, unit: null, sourceId: null }).ok, true);
  const rejected = acceptComposition({ amountPer100g: 12, unit: "mg", sourceId: null });
  assert.equal(rejected.ok, false);
  assert.equal(acceptComposition({ amountPer100g: 12, unit: "mg", sourceId: "ciqual-2025" }).ok, true);
  assert.equal(acceptComposition({ amountPer100g: 12, unit: null, sourceId: "ciqual-2025" }).ok, false);
});
