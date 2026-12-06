import assert from "node:assert/strict";
import test from "node:test";
import { convertMass, coverage, dayNutrients, intakeFromComposition, percentOfIntake, periodAverage, referenceTarget, resolveGrams, sumNutrient } from "@/domain/nutrition.ts";
import type { Composition, ReferenceValue } from "@/domain/types.ts";

const vitamin: Composition = {
  foodSlug: "probe",
  nutrientSlug: "vitamin-c",
  amountPer100g: 20,
  unit: "mg",
  preparation: "raw",
  ediblePercent: null,
};

test("150 g mit 20 mg/100 g ergeben 30 mg", () => {
  const result = intakeFromComposition(vitamin, 150, "raw");
  assert.equal(result.unknown, false);
  assert.equal(result.amount, 30);
  assert.equal(result.unit, "mg");
});

test("Gramm, Milligramm und Mikrogramm werden umgerechnet", () => {
  assert.equal(convertMass(1, "g", "mg"), 1000);
  assert.equal(convertMass(1, "mg", "µg"), 1000);
  assert.equal(convertMass(500, "µg", "mg"), 0.5);
});

test("Portionen nutzen das hinterlegte Grammgewicht", () => {
  assert.equal(resolveGrams({ grams: null, portionGrams: 125, portionCount: 2 }), 250);
  assert.equal(resolveGrams({ grams: null, portionGrams: null, portionCount: 1 }), null);
  assert.equal(resolveGrams({ grams: 40, portionGrams: 125, portionCount: 2 }), 40);
});

test("fehlender Wert bleibt von null unterscheidbar", () => {
  const missing = intakeFromComposition({ ...vitamin, amountPer100g: null }, 100, "raw");
  const zero = intakeFromComposition({ ...vitamin, amountPer100g: 0 }, 100, "raw");
  assert.equal(missing.unknown, true);
  assert.equal(missing.amount, null);
  assert.equal(zero.unknown, false);
  assert.equal(zero.amount, 0);
});

test("roh und gekocht werden nicht vermischt", () => {
  const cooked: Composition = { ...vitamin, preparation: "cooked", amountPer100g: 8 };
  const compositions = [vitamin, cooked];
  const raw = sumNutrient([{ foodSlug: "probe", grams: 100, preparation: "raw" }], compositions, "vitamin-c");
  const heat = sumNutrient([{ foodSlug: "probe", grams: 100, preparation: "cooked" }], compositions, "vitamin-c");
  assert.equal(raw.amount, 20);
  assert.equal(heat.amount, 8);
});

test("ein unbekannter Anteil macht die Summe unbekannt", () => {
  const known = sumNutrient(
    [
      { foodSlug: "a", grams: 100, preparation: "raw" },
      { foodSlug: "b", grams: 100, preparation: "raw" },
    ],
    [
      { ...vitamin, foodSlug: "a", amountPer100g: 10 },
      { ...vitamin, foodSlug: "b", amountPer100g: 5 },
    ],
    "vitamin-c",
  );
  const gap = sumNutrient(
    [
      { foodSlug: "a", grams: 100, preparation: "raw" },
      { foodSlug: "b", grams: 100, preparation: "raw" },
    ],
    [
      { ...vitamin, foodSlug: "a", amountPer100g: 10 },
      { ...vitamin, foodSlug: "b", amountPer100g: null },
    ],
    "vitamin-c",
  );
  assert.equal(known.amount, 15);
  assert.equal(gap.unknown, true);
  assert.equal(gap.amount, null);
});

test("Referenzwert und Obergrenze bleiben getrennt", () => {
  const intake: ReferenceValue = {
    nutrientSlug: "vitamin-c",
    group: "adult",
    ageMin: null,
    ageMax: null,
    kind: "recommended",
    value: 100,
    valueMin: null,
    valueMax: null,
    unit: "mg",
    sourceId: "test",
    validFrom: "2020-01-01",
    validTo: null,
    version: "1",
  };
  const upper: ReferenceValue = { ...intake, kind: "ul", value: 1000 };
  const lines = [{ foodSlug: "probe", grams: 100, preparation: "raw" }];
  const [row] = dayNutrients({
    lines,
    compositions: [{ ...vitamin, amountPer100g: 150 }],
    nutrientSlugs: ["vitamin-c"],
    intakeReference: () => intake,
    upperReference: () => upper,
  });
  assert.equal(row?.percent, 150);
  assert.equal(row?.aboveUpper, false);
});

test("unvollständige und leere Tage gehen nicht als null in den Durchschnitt", () => {
  const compositions = [vitamin];
  const skipped = periodAverage({
    nutrientSlug: "vitamin-c",
    compositions,
    days: [
      { date: "2026-01-01", loggedComplete: true, lines: [{ foodSlug: "probe", grams: 100, preparation: "raw" }] },
      { date: "2026-01-02", loggedComplete: true, lines: [{ foodSlug: "probe", grams: 50, preparation: "raw" }] },
      { date: "2026-01-03", loggedComplete: false, lines: [{ foodSlug: "probe", grams: 500, preparation: "raw" }] },
      { date: "2026-01-04", loggedComplete: true, lines: [] },
    ],
  });
  assert.equal(skipped.excludedIncomplete, 1);
  assert.equal(skipped.emptyComplete, 1);
  assert.equal(skipped.includedDays, 2);
  assert.equal(skipped.average, 15);
});

test("Gewicht und Größe bleiben außen vor, solange die Referenz sie nicht verlangt", () => {
  const absolute = { value: 100, unit: "mg" as const, basis: "absolute" as const };
  assert.equal(percentOfIntake(50, "mg", absolute, { weightKg: 80, heightCm: 180 }), 50);
  assert.equal(referenceTarget(absolute, { weightKg: null, heightCm: null }).blockedBy, null);
  const perKg = { value: 1, unit: "mg" as const, basis: "per-kg" as const };
  assert.equal(referenceTarget(perKg, { weightKg: null, heightCm: 180 }).blockedBy, "weight");
  assert.equal(percentOfIntake(35, "mg", perKg, { weightKg: 70, heightCm: null }), 50);
  const perCm = { value: 2, unit: "mg" as const, basis: "per-cm" as const };
  assert.equal(referenceTarget(perCm, { weightKg: 70, heightCm: null }).blockedBy, "height");
  assert.equal(referenceTarget(perCm, { weightKg: null, heightCm: 10 }).amount, 20);
});

test("Complete beginnt bei 100 Prozent, die Obergrenze bleibt getrennt", () => {
  assert.equal(coverage(null).state, "missing");
  assert.equal(coverage(40).state, "below");
  assert.equal(coverage(100).state, "met");
  const above = coverage(150);
  assert.equal(above.state, "above");
  if (above.state === "above") assert.equal(above.excess, 50);
});

test("essbarer Anteil wird nur angewendet, wenn er vorliegt", () => {
  const withEdible = intakeFromComposition({ ...vitamin, ediblePercent: 80 }, 100, "raw");
  assert.equal(withEdible.amount, 16);
});
