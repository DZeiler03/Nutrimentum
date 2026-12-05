import type { Period, ReferenceGroup, RegionMode } from "@/stores/profile";
import type { DiaryEntry, MealType } from "@/stores/diary";

export const BACKUP_KIND = "european-nutrition-atlas-backup";
export const BACKUP_VERSION = 1;

const groups = new Set<ReferenceGroup>(["adult", "youth", "child", "pregnancy", "lactation"]);
const regions = new Set<RegionMode>(["europe", "austria"]);
const periods = new Set<Period>(["day", "week", "month"]);
const meals = new Set<MealType>(["breakfast", "lunch", "dinner", "snack"]);

export type BackupProfile = {
  ageYears: number | null;
  referenceGroup: ReferenceGroup;
  weightKg: number | null;
  regionMode: RegionMode;
  preferredPeriod: Period;
};

export type BackupDiary = {
  entries: DiaryEntry[];
  completeDays: string[];
};

export type BackupFile = {
  kind: typeof BACKUP_KIND;
  version: typeof BACKUP_VERSION;
  profile: BackupProfile;
  diary: BackupDiary;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function optionalNumber(value: unknown) {
  if (value === null) return { ok: true as const, value: null };
  if (typeof value === "number" && Number.isFinite(value) && value > 0 && value < 400) {
    return { ok: true as const, value };
  }
  return { ok: false as const };
}

export function serializeBackup(profile: BackupProfile, diary: BackupDiary) {
  const file: BackupFile = {
    kind: BACKUP_KIND,
    version: BACKUP_VERSION,
    profile,
    diary,
  };
  return JSON.stringify(file, null, 2);
}

export function parseBackup(raw: string): { ok: true; file: BackupFile } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, error: "Die Datei ist kein gültiges JSON." };
  }
  if (!isRecord(parsed) || parsed.kind !== BACKUP_KIND || parsed.version !== BACKUP_VERSION) {
    return { ok: false, error: "Diese Datei ist kein Atlas-Backup dieser Version." };
  }
  if (!isRecord(parsed.profile) || !isRecord(parsed.diary)) {
    return { ok: false, error: "Profil oder Tagebuch fehlt. Nichts wurde übernommen." };
  }
  const age = optionalNumber(parsed.profile.ageYears);
  const weight = optionalNumber(parsed.profile.weightKg);
  if (!age.ok || !weight.ok) return { ok: false, error: "Alter oder Gewicht ist ungültig." };
  const referenceGroup = parsed.profile.referenceGroup;
  const regionMode = parsed.profile.regionMode;
  const preferredPeriod = parsed.profile.preferredPeriod;
  if (!groups.has(referenceGroup as ReferenceGroup)) return { ok: false, error: "Referenzgruppe fehlt oder ist unbekannt." };
  if (!regions.has(regionMode as RegionMode)) return { ok: false, error: "Region fehlt oder ist unbekannt." };
  if (!periods.has(preferredPeriod as Period)) return { ok: false, error: "Zeitraum fehlt oder ist unbekannt." };
  if (!Array.isArray(parsed.diary.entries) || !Array.isArray(parsed.diary.completeDays)) {
    return { ok: false, error: "Tagebuchstruktur ist unvollständig." };
  }
  const entries: DiaryEntry[] = [];
  for (const item of parsed.diary.entries) {
    if (!isRecord(item)) return { ok: false, error: "Ein Tagebucheintrag ist ungültig." };
    if (typeof item.id !== "string" || typeof item.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(item.date)) {
      return { ok: false, error: "Ein Tagebucheintrag hat kein gültiges Datum." };
    }
    if (!meals.has(item.meal as MealType) || typeof item.foodSlug !== "string") {
      return { ok: false, error: "Ein Tagebucheintrag hat keine gültige Mahlzeit." };
    }
    if (typeof item.grams !== "number" || !Number.isFinite(item.grams) || item.grams <= 0 || item.grams > 5000) {
      return { ok: false, error: "Eine Menge ist ungültig. Nichts wurde übernommen." };
    }
    entries.push({
      id: item.id,
      date: item.date,
      meal: item.meal as MealType,
      foodSlug: item.foodSlug,
      grams: item.grams,
    });
  }
  const completeDays = parsed.diary.completeDays.filter((day): day is string => typeof day === "string");
  if (completeDays.length !== parsed.diary.completeDays.length) {
    return { ok: false, error: "Die Liste vollständiger Tage ist ungültig." };
  }
  return {
    ok: true,
    file: {
      kind: BACKUP_KIND,
      version: BACKUP_VERSION,
      profile: {
        ageYears: age.value,
        referenceGroup: referenceGroup as ReferenceGroup,
        weightKg: weight.value,
        regionMode: regionMode as RegionMode,
        preferredPeriod: preferredPeriod as Period,
      },
      diary: { entries, completeDays },
    },
  };
}
