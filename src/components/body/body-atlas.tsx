import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useCatalog } from "@/db/catalog-context";
import type { BodyRegion } from "@/data/atlas";
import { foodsForRegion } from "@/domain/region";
import { cn } from "@/lib/cn";
import { useProfile } from "@/stores/profile";

export function BodyAtlas() {
  const catalog = useCatalog();
  const bodyRegions = catalog.bodyRegions;
  const [regionId, setRegionId] = useState(bodyRegions[0]?.id ?? "eyes");
  const [functionId, setFunctionId] = useState(bodyRegions[0]?.functions[0]?.id ?? "");
  const [nutrientSlug, setNutrientSlug] = useState(bodyRegions[0]?.functions[0]?.nutrientSlugs[0] ?? "");
  const austria = useProfile((state) => state.regionMode) === "austria";

  const region = bodyRegions.find((item) => item.id === regionId) ?? bodyRegions[0];
  const fn = region?.functions.find((item) => item.id === functionId) ?? region?.functions[0];
  const nutrient =
    catalog.nutrients.find((item) => item.slug === nutrientSlug) ??
    catalog.nutrients.find((item) => item.slug === fn?.nutrientSlugs[0]);

  const foods = useMemo(() => {
    const list = nutrient ? catalog.foods.filter((food) => food.nutrientSlugs.includes(nutrient.slug)) : [];
    return foodsForRegion(list, catalog.regionality, austria ? "austria" : "europe");
  }, [austria, catalog.foods, catalog.regionality, nutrient]);

  function selectRegion(next: BodyRegion) {
    const firstFn = next.functions[0];
    setRegionId(next.id);
    setFunctionId(firstFn?.id ?? "");
    setNutrientSlug(firstFn?.nutrientSlugs[0] ?? "");
  }

  function selectFunction(id: string) {
    const next = region?.functions.find((item) => item.id === id);
    setFunctionId(id);
    setNutrientSlug(next?.nutrientSlugs[0] ?? "");
  }

  if (!region || !fn) return null;

  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-3xl">
        <p className="eyebrow">Tafel · Körper</p>
        <h1 className="mt-2 font-serif text-4xl text-forest sm:text-5xl">Körperatlas</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Bereich, Funktion, Nährstoff, Lebensmittel. Die Abbildung ist eine stilisierte Aquarelltafel, keine medizinische Aufnahme und kein Befund.
        </p>
      </header>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,26rem)_1fr]">
        <figure className="folio p-3 sm:p-4 xl:sticky xl:top-24">
          <div className="relative">
            <img
              src="/illustrations/body.jpg"
              alt="Stilisierte Vorderansicht eines Menschen mit angedeuteten Organen, Knochen und Muskeln"
              className="block h-auto w-full rounded-2xl"
            />
            {bodyRegions.map((item) => {
              const active = item.id === region.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  aria-label={item.name}
                  onClick={() => selectRegion(item)}
                  className="absolute z-10 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
                  style={{ top: item.hotspot.top, left: item.hotspot.left }}
                >
                  <span
                    className={cn(
                      "size-4 rounded-full border-2 border-paper shadow-sm",
                      active ? "scale-125 bg-ochre" : "bg-forest/80",
                    )}
                  />
                  {active ? (
                    <span className="pointer-events-none absolute top-full left-1/2 z-20 mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-forest px-2.5 py-1 text-xs font-medium text-cream">
                      {item.short}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-1 text-xs text-muted">
            <span>Tafel I · Vorderansicht</span>
            <span>Markierung antippen</span>
          </figcaption>
        </figure>

        <section className="flex min-w-0 flex-col gap-5" aria-live="polite">
          <div className="folio overflow-hidden">
            <div className="grid gap-0 md:grid-cols-[minmax(0,16rem)_1fr]">
              <img src={region.image} alt="" className="h-56 w-full object-cover md:h-full md:min-h-56" />
              <div className="flex flex-col gap-3 p-5 sm:p-6">
                <p className="eyebrow">{region.short}</p>
                <h2 className="font-serif text-3xl text-forest">{region.name}</h2>
                <p className="text-sm leading-relaxed text-muted">{region.text}</p>
              </div>
            </div>
          </div>

          <ol className="grid gap-4">
            <li className="folio p-4 sm:p-5">
              <p className="eyebrow">1 · Funktion</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {region.functions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={item.id === fn.id}
                    onClick={() => selectFunction(item.id)}
                    className={cn(
                      "min-h-11 rounded-full px-4 text-sm",
                      item.id === fn.id ? "bg-forest text-cream" : "border border-line bg-paper text-forest",
                    )}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed">{fn.text}</p>
            </li>

            <li className="folio p-4 sm:p-5">
              <p className="eyebrow">2 · Beteiligte Nährstoffe</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {fn.nutrientSlugs.map((slug) => {
                  const item = catalog.nutrients.find((nutrient) => nutrient.slug === slug);
                  if (!item) return null;
                  const active = nutrient?.slug === item.slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setNutrientSlug(item.slug)}
                      className={cn(
                        "rounded-2xl border px-4 py-3 text-left",
                        active ? "border-forest bg-foam" : "border-line bg-paper",
                      )}
                    >
                      <span className="block font-medium text-forest">{item.name}</span>
                      <span className="mt-1 block text-xs text-muted">{item.category} · Demo</span>
                    </button>
                  );
                })}
              </div>
              {nutrient ? (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {nutrient.summary}{" "}
                  <Link
                    to="/naehrstoffe/$slug"
                    params={{ slug: nutrient.slug }}
                    className="font-medium text-forest underline decoration-line underline-offset-4"
                  >
                    Zur Nährstofftafel
                  </Link>
                </p>
              ) : null}
            </li>

            <li className="folio p-4 sm:p-5">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <p className="eyebrow">3 · Lebensmittel</p>
                <span className="chip">Menge nicht hinterlegt</span>
              </div>
              {foods.length === 0 ? (
                <p className="mt-3 text-sm text-muted">Für diesen Nährstoff ist kein Lebensmittelbeispiel hinterlegt.</p>
              ) : (
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {foods.map((food) => (
                    <li key={food.slug}>
                      <Link
                        to="/lebensmittel/$slug"
                        params={{ slug: food.slug }}
                        className="flex min-h-16 flex-col justify-center rounded-2xl border border-line bg-paper px-4 py-3"
                      >
                        <span className="font-medium text-forest">{food.name}</span>
                        <span className="text-xs text-muted">
                          {food.group}
                          {catalog.compositions.some((item) => item.foodSlug === food.slug && item.amountPer100g !== null) ? "" : " · ohne Menge"}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ol>
        </section>
      </div>

      <section>
        <h2 className="font-serif text-2xl text-forest">Alle Tafeln</h2>
        <ul className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {bodyRegions.map((item) => {
            const active = item.id === region.id;
            return (
              <li key={item.id} className="w-28 shrink-0">
                <button
                  type="button"
                  onClick={() => selectRegion(item)}
                  aria-pressed={active}
                  className={cn("w-full overflow-hidden rounded-2xl border text-left", active ? "border-ochre" : "border-line")}
                >
                  <img src={item.image} alt="" className="aspect-square w-full object-cover" />
                  <span className="block bg-paper px-2 py-2 text-xs font-medium text-forest">{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
