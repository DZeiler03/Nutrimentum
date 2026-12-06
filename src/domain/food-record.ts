import type { Composition } from "@/domain/types";

export function acceptComposition(row: Pick<Composition, "amountPer100g" | "unit" | "sourceId">) {
  if (row.amountPer100g === null) return { ok: true as const };
  if (!row.sourceId) return { ok: false as const, error: "Ein Messwert ohne Quelle wird nicht übernommen." };
  if (row.unit === null) return { ok: false as const, error: "Ein Messwert ohne Einheit wird nicht übernommen." };
  if (!Number.isFinite(row.amountPer100g) || row.amountPer100g < 0) {
    return { ok: false as const, error: "Der Messwert ist keine gültige Zahl." };
  }
  return { ok: true as const };
}
