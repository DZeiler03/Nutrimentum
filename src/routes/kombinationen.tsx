import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { foods, interactions, nutrientBySlug } from "@/data/atlas";
import { useProfile } from "@/stores/profile";

export const Route = createFileRoute("/kombinationen")({ component: CombinationsPage });

function CombinationsPage() {
  const austria = useProfile((state) => state.regionMode) === "austria";
  const [picked, setPicked] = useState<string[]>(["spinat", "brokkoli"]);
  const [active, setActive] = useState(interactions[0]?.id ?? "");
  const interaction = interactions.find((item) => item.id === active) ?? interactions[0];

  const orderedFoods = useMemo(() => {
    if (!austria) return foods;
    return [...foods].sort((a, b) => Number(b.austriaEmphasis) - Number(a.austriaEmphasis));
  }, [austria]);

  function toggle(slug: string) {
    setPicked((current) => (current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]));
  }

  const selected = foods.filter((food) => picked.includes(food.slug));
  const covered = [...new Set(selected.flatMap((food) => food.nutrientSlugs))];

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
        {interactions.map((item) => (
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
              const nutrient = nutrientBySlug(slug);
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
        <p className="mt-2 text-sm text-muted">Gewählte Lebensmittel zeigen nur, welche Nährstoffe qualitativ vorkommen können. Gramm werden hier nicht umgerechnet.</p>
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
          <p className="eyebrow">Qualitativ berührt</p>
          {covered.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Noch kein Lebensmittel gewählt.</p>
          ) : (
            <ul className="mt-3 flex flex-wrap gap-2">
              {covered.map((slug) => {
                const nutrient = nutrientBySlug(slug);
                return nutrient ? (
                  <li key={slug}><span className="chip">{nutrient.name}</span></li>
                ) : null;
              })}
            </ul>
          )}
          <p className="mt-3 text-xs text-muted">Keine Summe, kein Prozent, kein Complete. Dafür fehlen geprüfte Werte pro 100 g.</p>
        </div>
      </section>
    </div>
  );
}
