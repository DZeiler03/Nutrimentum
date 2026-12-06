import assert from "node:assert/strict";
import test from "node:test";
import { diaryToCsv } from "@/domain/diary-csv.ts";

test("CSV exportiert Einträge ohne erfundene Nährstoffmengen", () => {
  const csv = diaryToCsv(
    [{ id: "1", date: "2026-12-05", meal: "lunch", foodSlug: "apfel", grams: 150 }],
    () => 'Apfel "rot"',
    () => false,
  );
  assert.match(csv, /datum,mahlzeit,lebensmittel,gramm,zusammensetzung/);
  assert.match(csv, /2026-12-05,"Mittagessen","Apfel ""rot""",150,nicht hinterlegt/);
});
