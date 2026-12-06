import type { Composition, MassUnit, ReferenceValue } from "@/domain/types";

const TO_MICROGRAM: Record<MassUnit, number> = {
  g: 1_000_000,
  mg: 1_000,
  "µg": 1,
};

export function convertMass(value: number, from: MassUnit, to: MassUnit) {
  return (value * TO_MICROGRAM[from]) / TO_MICROGRAM[to];
}

export function resolveGrams(input: { grams: number | null; portionGrams: number | null; portionCount: number | null }) {
  if (input.grams !== null) return input.grams;
  if (input.portionGrams === null || input.portionCount === null) return null;
  return input.portionGrams * input.portionCount;
}

export type IntakeResult = {
  amount: number | null;
  unit: MassUnit | null;
  unknown: boolean;
};

export function intakeFromComposition(composition: Composition | undefined, grams: number, preparation: string): IntakeResult {
  if (!composition || composition.preparation !== preparation) return { amount: null, unit: null, unknown: true };
  if (composition.amountPer100g === null || composition.unit === null) return { amount: null, unit: composition.unit, unknown: true };
  const edible = composition.ediblePercent;
  const usedGrams = edible === null ? grams : grams * (edible / 100);
  return {
    amount: (usedGrams / 100) * composition.amountPer100g,
    unit: composition.unit,
    unknown: false,
  };
}

export type MealLine = {
  foodSlug: string;
  grams: number;
  preparation: string;
};

export function sumNutrient(lines: MealLine[], compositions: Composition[], nutrientSlug: string): IntakeResult {
  let totalMicrograms: number | null = 0;
  let unit: MassUnit | null = null;
  let seen = false;
  for (const line of lines) {
    const composition = compositions.find(
      (item) => item.foodSlug === line.foodSlug && item.nutrientSlug === nutrientSlug && item.preparation === line.preparation,
    );
    const intake = intakeFromComposition(composition, line.grams, line.preparation);
    if (intake.unknown || intake.amount === null || intake.unit === null) {
      return { amount: null, unit: intake.unit ?? unit, unknown: true };
    }
    seen = true;
    unit ??= intake.unit;
    totalMicrograms += convertMass(intake.amount, intake.unit, "µg");
  }
  if (!seen || totalMicrograms === null || unit === null) return { amount: null, unit, unknown: true };
  return { amount: convertMass(totalMicrograms, "µg", unit), unit, unknown: false };
}

export function referenceTarget(
  reference: Pick<ReferenceValue, "value" | "unit" | "basis"> | null,
  body: { weightKg: number | null; heightCm: number | null },
) {
  if (!reference || reference.value === null) return { amount: null as number | null, unit: reference?.unit ?? null, blockedBy: null as "weight" | "height" | null };
  const basis = reference.basis ?? "absolute";
  if (basis === "absolute") return { amount: reference.value, unit: reference.unit, blockedBy: null };
  if (basis === "per-kg") {
    if (body.weightKg === null) return { amount: null, unit: reference.unit, blockedBy: "weight" as const };
    return { amount: reference.value * body.weightKg, unit: reference.unit, blockedBy: null };
  }
  if (body.heightCm === null) return { amount: null, unit: reference.unit, blockedBy: "height" as const };
  return { amount: reference.value * body.heightCm, unit: reference.unit, blockedBy: null };
}

export function percentOfIntake(
  amount: number | null,
  amountUnit: MassUnit | null,
  reference: Pick<ReferenceValue, "value" | "unit" | "basis"> | null,
  body: { weightKg: number | null; heightCm: number | null } = { weightKg: null, heightCm: null },
) {
  const target = referenceTarget(reference, body);
  if (amount === null || amountUnit === null || target.amount === null || target.unit === null) return null;
  const referenceInAmountUnit = convertMass(target.amount, target.unit, amountUnit);
  if (referenceInAmountUnit === 0) return null;
  return (amount / referenceInAmountUnit) * 100;
}

export function exceedsUpper(amount: number | null, amountUnit: MassUnit | null, upper: Pick<ReferenceValue, "value" | "unit"> | null) {
  if (upper === null || upper.value === null) return null;
  if (amount === null || amountUnit === null) return null;
  return convertMass(amount, amountUnit, upper.unit) > upper.value;
}

export type DayNutrient = IntakeResult & {
  nutrientSlug: string;
  percent: number | null;
  aboveUpper: boolean | null;
};

export function dayNutrients(input: {
  lines: MealLine[];
  compositions: Composition[];
  nutrientSlugs: string[];
  intakeReference: (slug: string) => ReferenceValue | null;
  upperReference: (slug: string) => ReferenceValue | null;
  body?: { weightKg: number | null; heightCm: number | null };
}): DayNutrient[] {
  const body = input.body ?? { weightKg: null, heightCm: null };
  return input.nutrientSlugs.map((nutrientSlug) => {
    const intake = sumNutrient(input.lines, input.compositions, nutrientSlug);
    const reference = input.intakeReference(nutrientSlug);
    const upper = input.upperReference(nutrientSlug);
    return {
      nutrientSlug,
      ...intake,
      percent: percentOfIntake(intake.amount, intake.unit, reference, body),
      aboveUpper: exceedsUpper(intake.amount, intake.unit, upper),
    };
  });
}

export function coverage(percent: number | null) {
  if (percent === null) return { state: "missing" as const };
  if (percent > 100) return { state: "above" as const, percent, excess: percent - 100 };
  if (percent === 100) return { state: "met" as const, percent };
  return { state: "below" as const, percent };
}

export type DayLog = {
  date: string;
  loggedComplete: boolean;
  lines: MealLine[];
};

export function periodAverage(input: {
  days: DayLog[];
  compositions: Composition[];
  nutrientSlug: string;
}) {
  const excludedIncomplete = input.days.filter((day) => !day.loggedComplete).length;
  const complete = input.days.filter((day) => day.loggedComplete && day.lines.length > 0);
  const emptyComplete = input.days.filter((day) => day.loggedComplete && day.lines.length === 0).length;
  if (complete.length === 0) {
    return { average: null as number | null, unit: null as MassUnit | null, includedDays: 0, excludedIncomplete, emptyComplete, unknown: true };
  }
  let total = 0;
  let unit: MassUnit | null = null;
  for (const day of complete) {
    const intake = sumNutrient(day.lines, input.compositions, input.nutrientSlug);
    if (intake.unknown || intake.amount === null || intake.unit === null) {
      return { average: null, unit: intake.unit, includedDays: 0, excludedIncomplete, emptyComplete, unknown: true };
    }
    unit ??= intake.unit;
    total += convertMass(intake.amount, intake.unit, unit);
  }
  return {
    average: total / complete.length,
    unit,
    includedDays: complete.length,
    excludedIncomplete,
    emptyComplete,
    unknown: false,
  };
}
