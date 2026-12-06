import assert from "node:assert/strict";
import test from "node:test";
import { parseReferenceImport } from "@/domain/references-import.ts";

const valid = {
  kind: "european-nutrition-atlas-references",
  version: 1,
  values: [
    {
      nutrientSlug: "vitamin-c",
      group: "adult",
      ageMin: null,
      ageMax: null,
      kind: "recommended",
      value: 110,
      valueMin: null,
      valueMax: null,
      unit: "mg",
      validFrom: "2024-01-01",
      validTo: null,
      version: "2024",
      source: {
        id: "dge-2024",
        title: "Referenzwerte",
        publisher: "DGE",
        url: null,
        license: "Angabe der herausgebenden Stelle",
        attribution: "DGE",
        accessedOn: "2026-01-01",
      },
    },
  ],
};

test("komplette Referenzwerte werden übernommen", () => {
  const result = parseReferenceImport(JSON.stringify(valid));
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.data.values[0]?.sourceId, "dge-2024");
});

test("Werte ohne Quelle werden abgelehnt", () => {
  const broken = structuredClone(valid);
  broken.values[0].source.title = "";
  const result = parseReferenceImport(JSON.stringify(broken));
  assert.equal(result.ok, false);
});
