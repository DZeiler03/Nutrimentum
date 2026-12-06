import type { AtlasDatabase } from "@/db/atlas-db";
import type { ReferenceImport } from "@/domain/references-import";
import type { DiaryEntry } from "@/stores/diary";
import type { OnboardingStatus, Period, ReferenceGroup, RegionMode, Sex } from "@/stores/profile";

export async function persistProfile(
  db: AtlasDatabase,
  profile: {
    ageYears: number | null;
    referenceGroup: ReferenceGroup;
    sex: Sex | null;
    heightCm: number | null;
    weightKg: number | null;
    regionMode: RegionMode;
    preferredPeriod: Period;
    onboardingStatus: OnboardingStatus;
  },
) {
  await db.profile.put({ id: "local", ...profile });
}

export async function persistDiary(db: AtlasDatabase, diary: { entries: DiaryEntry[]; completeDays: string[] }) {
  await db.transaction("rw", db.diaryEntries, db.diaryDays, async () => {
    await db.diaryEntries.clear();
    await db.diaryDays.clear();
    if (diary.entries.length > 0) await db.diaryEntries.bulkPut(diary.entries);
    if (diary.completeDays.length > 0) {
      await db.diaryDays.bulkPut(diary.completeDays.map((date) => ({ date, complete: true as const })));
    }
  });
}

export async function readUser(db: AtlasDatabase) {
  const [profile, entries, days] = await Promise.all([db.profile.get("local"), db.diaryEntries.toArray(), db.diaryDays.toArray()]);
  return {
    profile: profile ?? null,
    diary: {
      entries,
      completeDays: days.filter((day) => day.complete).map((day) => day.date),
    },
  };
}

export async function replaceReferences(db: AtlasDatabase, data: ReferenceImport) {
  await db.transaction("rw", db.sources, db.referenceValues, async () => {
    await db.sources.clear();
    await db.referenceValues.clear();
    if (data.sources.length > 0) await db.sources.bulkPut(data.sources);
    if (data.values.length > 0) await db.referenceValues.bulkAdd(data.values);
  });
}
