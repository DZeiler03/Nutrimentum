import type { RegionMode, SeasonRecord } from "@/domain/types";

export function acceptSeason(record: { sourceId?: string | null }) {
  if (!record.sourceId) return { ok: false as const, error: "Eine Saisonangabe ohne Quelle wird nicht übernommen." };
  return { ok: true as const };
}

export function filterSeasons(
  records: SeasonRecord[],
  query: { month: number; regionMode: RegionMode; group: string },
) {
  return records.filter((record) => {
    if (record.month !== query.month) return false;
    if (query.regionMode === "austria" && record.region !== "austria") return false;
    if (query.regionMode === "europe" && record.region !== "europe") return false;
    if (query.group !== "alle" && record.group !== query.group) return false;
    return true;
  });
}
