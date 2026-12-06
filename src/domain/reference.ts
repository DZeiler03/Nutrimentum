import type { ReferenceGroup, ReferenceKind, ReferenceValue } from "@/domain/types";
import type { Sex } from "@/stores/profile";

export const referenceKindLabel: Record<ReferenceKind, string> = {
  recommended: "Empfohlene Zufuhr",
  estimated: "Schätzwert",
  adequate: "Angemessene Zufuhr",
  guideline: "Richtwert",
  ul: "Obergrenze",
};

export type ReferenceQuery = {
  nutrientSlug: string;
  group: ReferenceGroup;
  ageYears: number | null;
  onDate: string;
  kind: "intake" | "ul";
  sex?: Sex | null;
};

const INTAKE_KINDS = new Set<ReferenceKind>(["recommended", "estimated", "adequate", "guideline"]);

function sexMatches(value: ReferenceValue, sex: Sex | null | undefined) {
  const required = value.sex ?? null;
  if (required === null || required === "any") return true;
  return sex === required;
}

function ageMatches(value: ReferenceValue, ageYears: number | null) {
  if (ageYears === null) return value.ageMin === null && value.ageMax === null;
  if (value.ageMin !== null && ageYears < value.ageMin) return false;
  if (value.ageMax !== null && ageYears > value.ageMax) return false;
  return true;
}

function dateMatches(value: ReferenceValue, onDate: string) {
  if (value.validFrom > onDate) return false;
  if (value.validTo !== null && value.validTo < onDate) return false;
  return true;
}

export function selectReference(values: ReferenceValue[], query: ReferenceQuery): ReferenceValue | null {
  const matches = values.filter((value) => {
    if (value.nutrientSlug !== query.nutrientSlug || value.group !== query.group) return false;
    if (query.kind === "ul") {
      if (value.kind !== "ul") return false;
    } else if (!INTAKE_KINDS.has(value.kind)) return false;
    return ageMatches(value, query.ageYears) && sexMatches(value, query.sex) && dateMatches(value, query.onDate);
  });
  matches.sort((a, b) => (a.validFrom < b.validFrom ? 1 : a.validFrom > b.validFrom ? -1 : 0));
  return matches[0] ?? null;
}
