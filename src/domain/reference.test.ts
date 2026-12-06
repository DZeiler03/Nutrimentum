import assert from "node:assert/strict";
import test from "node:test";
import { selectReference } from "@/domain/reference.ts";
import type { ReferenceValue } from "@/domain/types.ts";

const adult: ReferenceValue = {
  nutrientSlug: "vitamin-c",
  group: "adult",
  ageMin: null,
  ageMax: null,
  kind: "recommended",
  value: 110,
  valueMin: null,
  valueMax: null,
  unit: "mg",
  sourceId: "dge",
  validFrom: "2024-01-01",
  validTo: null,
  version: "2024",
};

const older: ReferenceValue = { ...adult, value: 90, validFrom: "2015-01-01", validTo: "2023-12-31", version: "2015" };
const youth: ReferenceValue = { ...adult, group: "youth", ageMin: 13, ageMax: 18, value: 85 };
const upper: ReferenceValue = { ...adult, kind: "ul", value: 1000 };
const rangeOnly: ReferenceValue = { ...adult, nutrientSlug: "wasser", kind: "guideline", value: null, valueMin: 2000, valueMax: 3000, unit: "g" };

test("wählt den gültigen Zufuhrwert und nicht die Obergrenze", () => {
  const selected = selectReference([older, adult, upper], {
    nutrientSlug: "vitamin-c",
    group: "adult",
    ageYears: 30,
    onDate: "2026-06-01",
    kind: "intake",
  });
  assert.equal(selected?.value, 110);
  assert.equal(selected?.kind, "recommended");
  const limit = selectReference([older, adult, upper], {
    nutrientSlug: "vitamin-c",
    group: "adult",
    ageYears: 30,
    onDate: "2026-06-01",
    kind: "ul",
  });
  assert.equal(limit?.value, 1000);
});

test("Jugendliche bekommen den altersabhängigen Wert", () => {
  const selected = selectReference([adult, youth], {
    nutrientSlug: "vitamin-c",
    group: "youth",
    ageYears: 16,
    onDate: "2026-06-01",
    kind: "intake",
  });
  assert.equal(selected?.value, 85);
  const tooYoung = selectReference([youth], {
    nutrientSlug: "vitamin-c",
    group: "youth",
    ageYears: 10,
    onDate: "2026-06-01",
    kind: "intake",
  });
  assert.equal(tooYoung, null);
});

test("geschlechtsspezifische Werte gelten nur für das passende Geschlecht", () => {
  const female = { ...adult, sex: "female" as const, value: 70 };
  const any = { ...adult, sex: "any" as const, value: 60, validFrom: "2023-01-01" };
  assert.equal(
    selectReference([female], {
      nutrientSlug: "vitamin-c",
      group: "adult",
      ageYears: null,
      onDate: "2026-06-01",
      kind: "intake",
      sex: "male",
    }),
    null,
  );
  assert.equal(
    selectReference([female, any], {
      nutrientSlug: "vitamin-c",
      group: "adult",
      ageYears: null,
      onDate: "2026-06-01",
      kind: "intake",
      sex: "diverse",
    })?.value,
    60,
  );
  assert.equal(
    selectReference([female], {
      nutrientSlug: "vitamin-c",
      group: "adult",
      ageYears: null,
      onDate: "2026-06-01",
      kind: "intake",
      sex: "female",
    })?.value,
    70,
  );
});

test("fehlender Referenzwert bleibt fehlend, ein Bereich wird nicht zur Mitte", () => {
  assert.equal(
    selectReference([adult], {
      nutrientSlug: "eisen",
      group: "adult",
      ageYears: null,
      onDate: "2026-06-01",
      kind: "intake",
    }),
    null,
  );
  const selected = selectReference([rangeOnly], {
    nutrientSlug: "wasser",
    group: "adult",
    ageYears: null,
    onDate: "2026-06-01",
    kind: "intake",
  });
  assert.equal(selected?.value, null);
  assert.equal(selected?.valueMin, 2000);
  assert.equal(selected?.valueMax, 3000);
});
