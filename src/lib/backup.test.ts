import assert from "node:assert/strict";
import test from "node:test";
import { parseBackup, serializeBackup } from "@/lib/backup.ts";

test("Version 1 bleibt lesbar, Version 2 nimmt Größe und Geschlecht mit", () => {
  const legacy = parseBackup(
    JSON.stringify({
      kind: "european-nutrition-atlas-backup",
      version: 1,
      profile: {
        ageYears: 23,
        referenceGroup: "adult",
        weightKg: null,
        regionMode: "europe",
        preferredPeriod: "week",
      },
      diary: { entries: [], completeDays: [] },
    }),
  );
  assert.equal(legacy.ok, true);
  if (legacy.ok) {
    assert.equal(legacy.file.profile.heightCm, null);
    assert.equal(legacy.file.profile.sex, null);
    assert.equal(legacy.file.profile.onboardingStatus, "done");
  }
  const raw = serializeBackup(
    {
      ageYears: null,
      referenceGroup: "youth",
      sex: "diverse",
      heightCm: 168,
      weightKg: null,
      regionMode: "austria",
      preferredPeriod: "day",
      onboardingStatus: "skipped",
    },
    { entries: [], completeDays: [] },
  );
  const next = parseBackup(raw);
  assert.equal(next.ok, true);
  if (next.ok) {
    assert.equal(next.file.version, 2);
    assert.equal(next.file.profile.heightCm, 168);
    assert.equal(next.file.profile.sex, "diverse");
  }
});
