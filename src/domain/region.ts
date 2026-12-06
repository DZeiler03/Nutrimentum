export function orderFoodsForRegion<T extends { austriaEmphasis: boolean }>(foods: T[], mode: "europe" | "austria") {
  if (mode !== "austria") return foods;
  return [...foods].sort((a, b) => Number(b.austriaEmphasis) - Number(a.austriaEmphasis));
}
