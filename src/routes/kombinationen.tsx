import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useCatalog } from "@/db/catalog-context";
import { sumNutrient } from "@/domain/nutrition";
import { orderFoodsForRegion } from "@/domain/region";
import { useProfile } from "@/stores/profile";

export const Route = createFileRoute("/kombinationen")({ component: CombinationsPage });

function CombinationsPage() {
  const catalog = useCatalog();
  const austria = useProfile((state) => state.regionMode) === "austria";
  const [picked, setPicked] = useState<string[]>(["spinat", "brokkoli"]);
  const [grams, setGrams] = useState("100");
  const [active, setActive] = useState(catalog.interactions[0]?.id ?? "");
  const interaction = catalog.interactions.find((item) => item.id === active) ?? catalog.interactions[0];

  const orderedFoods = useMemo(
    () => orderFoodsForRegion(catalog.foods, austria ? "austria" : "europe"),
    [austria, catalog.foods],
  );

  function toggle(slug: string) {
    setPicked((current) => (current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]));
  }

  const selected = catalog.foods.filter((food) => picked.includes(food.slug));
  const covered = [...new Set(selected.flatMap((food) => food.nutrientSlugs))];
  const amount = Number(grams.replace(",", "."));
  const lines =
    Number.isFinite(amount) && amount > 0
      ? selected.map((food) => ({ foodSlug: food.slug, grams: amount, preparation: "unspecified" }))
      : [];
  const totals = covered.map((slug) => ({
    slug,
    name: catalog.nutrients.find((item) => item.slug === slug)?.name ?? slug,
    intake: sumNutrient(lines, catalog.compositions, slug),
  }));

  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-3xl">
        <p className="eyebrow">Kombinationen</p>
        <h1 className="mt-2 font-serif text-4xl text-forest">Was sich ergänzen kann</h1>
        <p className="mt-3 text-muted">
          Keine Superfood-Versprechen. Die Zusammenhänge sind als Demo gekennzeichnet, weil die Quellen in dieser Version nicht hinterlegt sind. Der Mahlzeiten-Builder rechnet keine Mengen.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        {catalog.interactions.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item.id)}
            aria-pressed={interaction?.id === item.id}
            className="folio p-5 text-left"
          >
            <span className="chip">Demo · Evidenz nicht belegt</span>
            <h2 className="mt-3 font-serif text-2xl text-forest">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.mechanism}</p>
          </button>
        ))}
      </div>

      {interaction ? (
        <section className="folio p-5">
          <h2 className="font-serif text-2xl text-forest">{interaction.title}</h2>
          <p className="mt-2 text-sm leading-relaxed">{interaction.evidence}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {interaction.nutrientSlugs.map((slug) => {
              const nutrient = catalog.nutrients.find((item) => item.slug === slug);
              if (!nutrient) return null;
              return (
                <li key={slug}>
                  <Link to="/naehrstoffe/$slug" params={{ slug }} className="chip">
                    {nutrient.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="folio p-5">
        <h2 className="font-serif text-2xl text-forest">Mahlzeit skizzieren</h2>
        <p className="mt-2 text-sm text-muted">Dieselbe Rechnung wie im Tagebuch. Ohne Wert pro 100 g bleibt die Summe unbekannt.</p>
        <label className="mt-4 flex max-w-xs flex-col gap-1 text-sm">
          Angenommene Gramm je gewähltem Lebensmittel
          <input className="field" inputMode="decimal" value={grams} onChange={(event) => setGrams(event.target.value)} />
        </label>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {orderedFoods.map((food) => {
            const on = picked.includes(food.slug);
            return (
              <li key={food.slug}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(food.slug)}
                  className="flex min-h-14 w-full items-center justify-between rounded-2xl border border-line px-4 py-3 text-left"
                >
                  <span>
                    <span className="block font-medium text-forest">{food.name}</span>
                    <span className="text-xs text-muted">{food.group}{austria && food.austriaEmphasis ? " · Österreich" : ""}</span>
                  </span>
                  <span className="chip">{on ? "Dabei" : "Hinzu"}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-5">
          <p className="eyebrow">Berechnung</p>
          {totals.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Noch kein Lebensmittel gewählt.</p>
          ) : (
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              {totals.map((item) => (
                <li key={item.slug} className="flex justify-between gap-3">
                  <span>{item.name}</span>
                  <span className="text-muted">
                    {item.intake.unknown || item.intake.amount === null
                      ? "unbekannt"
                      : `${item.intake.amount} ${item.intake.unit}`}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-xs text-muted">Kein Complete. Ein Referenzwert fehlt oder die Zusammensetzung ist nicht hinterlegt. Unbekannt ist nicht null.</p>
        </div>
      </section>
    </div>
  );
}
