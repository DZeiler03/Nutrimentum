import { createFileRoute, Link } from "@tanstack/react-router";
import { useCatalog } from "@/db/catalog-context";

export const Route = createFileRoute("/lebensmittel/$slug")({ component: FoodPage });

function FoodPage() {
  const { slug } = Route.useParams();
  const catalog = useCatalog();
  const food = catalog.foods.find((item) => item.slug === slug);
  if (!food) {
    return (
      <div>
        <h1 className="font-serif text-3xl text-forest">Nicht gefunden</h1>
        <Link to="/lebensmittel" className="mt-4 inline-block text-forest underline">Zurück</Link>
      </div>
    );
  }

  return (
    <article className="flex max-w-3xl flex-col gap-6">
      <header>
        <p className="eyebrow">{food.group}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="font-serif text-4xl text-forest">{food.name}</h1>
          <span className="chip">{catalog.sources.some((item) => catalog.compositions.some((row) => row.foodSlug === food.slug && row.sourceId === item.id)) ? "USDA" : "Demo"}</span>
        </div>
        <p className="mt-3 text-muted">{food.summary}</p>
      </header>
      <section className="grid gap-3 sm:grid-cols-2">
        <div className="folio p-5">
          <h2 className="font-serif text-xl text-forest">Europa</h2>
          <p className="mt-2 text-sm leading-relaxed">{food.europeNote}</p>
          <p className="mt-2 text-xs text-muted">Etablierung, Anbau und Produktion nur mit Quelle. Hier ist keine hinterlegt.</p>
        </div>
        <div className="folio p-5">
          <h2 className="font-serif text-xl text-forest">Österreich</h2>
          <p className="mt-2 text-sm leading-relaxed">{food.austriaNote}</p>
          <p className="mt-2 text-xs text-muted">
            {catalog.regionality.some((item) => item.foodSlug === food.slug && item.producedInAustria === true && item.sourceId)
              ? "Produktion in Österreich ist belegt."
              : "Kein Datensatz zu Herkunft, Anbaubarkeit, Produktion, Sorte oder Rasse."}
          </p>
        </div>
      </section>
      <section className="folio p-5">
        <h2 className="font-serif text-xl text-forest">Nährstoffe je 100 g</h2>
        <p className="mt-1 text-sm text-muted">Zubereitung: {food.preparation ?? "nicht festgelegt"}. Essbarer Anteil: nicht hinterlegt, die Rechnung benutzt die eingetragenen Gramm.</p>
        <ul className="mt-3 flex flex-col gap-2">
          {food.nutrientSlugs.map((nutrientSlug) => {
            const nutrient = catalog.nutrients.find((item) => item.slug === nutrientSlug);
            const composition = catalog.compositions.find(
              (item) => item.foodSlug === food.slug && item.nutrientSlug === nutrientSlug && item.preparation === (food.preparation ?? "unspecified"),
            );
            if (!nutrient) return null;
            const amount =
              composition && composition.amountPer100g !== null && composition.unit
                ? `${composition.amountPer100g} ${composition.unit}`
                : "Menge nicht hinterlegt";
            const source = catalog.sources.find((item) => item.id === composition?.sourceId);
            return (
              <li key={nutrient.slug}>
                <Link to="/naehrstoffe/$slug" params={{ slug: nutrient.slug }} className="font-medium text-forest underline decoration-line underline-offset-4">
                  {nutrient.name}
                </Link>
                <span className="mt-1 block text-xs text-muted">
                  {amount}
                  {composition?.measurement === "Z" ? " · USDA führt den Wert als vernachlässigbar" : ""}
                  {source ? ` · ${source.attribution}` : ""}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-4">
          <h3 className="text-sm font-semibold text-forest">Portionen</h3>
          {catalog.portions.some((item) => item.foodSlug === food.slug && item.grams !== null) ? (
            <ul className="mt-2 text-sm text-muted">
              {catalog.portions.filter((item) => item.foodSlug === food.slug).map((item) => (
                <li key={`${item.label}-${item.grams}`}>{item.label}: {item.grams} g</li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-muted">Keine Portion mit Grammangabe hinterlegt.</p>
          )}
        </div>
      </section>
      <section className="folio p-5">
        <h2 className="font-serif text-xl text-forest">Art, Sorte, Rasse</h2>
        {catalog.species.some((item) => item.foodSlug === food.slug) ? (
          <ul className="mt-2 text-sm">
            {catalog.species.filter((item) => item.foodSlug === food.slug).map((item) => (
              <li key={item.id}>{item.scientificName}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted">Kein wissenschaftlicher Artname in der verwendeten Tabelle.</p>
        )}
        <p className="mt-2 text-sm text-muted">
          {catalog.breeds.some((item) => item.foodSlug === food.slug) ? "Sorten oder Rassen sind verknüpft." : "Keine Sorte und keine Nutztierrasse hinterlegt."}
        </p>
      </section>
      <details className="folio p-5">
        <summary className="cursor-pointer font-medium text-forest">Was bewusst fehlt</summary>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Lagerfähigkeit, Saison und essbarer Anteil sind in der USDA-Tabelle nicht enthalten und bleiben leer. Eine Sorte oder Rasse wird nicht erfunden.
        </p>
      </details>
    </article>
  );
}
