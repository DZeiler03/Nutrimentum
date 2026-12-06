import { z } from "zod";
import type { ReferenceValue, SourceRecord } from "@/domain/types";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const valueSchema = z
  .object({
    nutrientSlug: z.string().min(1),
    group: z.enum(["adult", "youth", "child", "pregnancy", "lactation"]),
    ageMin: z.number().nullable(),
    ageMax: z.number().nullable(),
    kind: z.enum(["recommended", "estimated", "adequate", "guideline", "ul"]),
    value: z.number().nullable(),
    valueMin: z.number().nullable(),
    valueMax: z.number().nullable(),
    unit: z.enum(["g", "mg", "µg"]),
    validFrom: date,
    validTo: date.nullable(),
    version: z.string().min(1),
    sex: z.enum(["female", "male", "any"]).nullable().optional(),
    basis: z.enum(["absolute", "per-kg", "per-cm"]).optional(),
    source: z.object({
      id: z.string().min(1),
      title: z.string().min(1),
      publisher: z.string().min(1),
      url: z.string().nullable(),
      license: z.string().min(1),
      attribution: z.string().min(1),
      accessedOn: date,
    }),
  })
  .refine((item) => item.value !== null || (item.valueMin !== null && item.valueMax !== null), {
    message: "Wert oder Bereich fehlt",
  });

const documentSchema = z.object({
  kind: z.literal("european-nutrition-atlas-references"),
  version: z.literal(1),
  values: z.array(valueSchema).min(1),
});

export type ReferenceImport = {
  sources: SourceRecord[];
  values: ReferenceValue[];
};

export function parseReferenceImport(raw: string): { ok: true; data: ReferenceImport } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, error: "Die Datei ist kein gültiges JSON." };
  }
  const result = documentSchema.safeParse(parsed);
  if (!result.success) {
    return { ok: false, error: "Referenzwerte ohne Quelle, Lizenz oder Wert werden nicht übernommen." };
  }
  const sources = new Map<string, SourceRecord>();
  const values: ReferenceValue[] = [];
  for (const item of result.data.values) {
    sources.set(item.source.id, {
      id: item.source.id,
      title: item.source.title,
      publisher: item.source.publisher,
      url: item.source.url,
      license: item.source.license,
      attribution: item.source.attribution,
      accessedOn: item.source.accessedOn,
    });
    values.push({
      nutrientSlug: item.nutrientSlug,
      group: item.group,
      ageMin: item.ageMin,
      ageMax: item.ageMax,
      kind: item.kind,
      value: item.value,
      valueMin: item.valueMin,
      valueMax: item.valueMax,
      unit: item.unit,
      sourceId: item.source.id,
      validFrom: item.validFrom,
      validTo: item.validTo,
      version: item.version,
      sex: item.sex ?? null,
      basis: item.basis ?? "absolute",
    });
  }
  return { ok: true, data: { sources: [...sources.values()], values } };
}
