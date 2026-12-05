import { createFileRoute, Link } from "@tanstack/react-router";
import { foodBySlug, nutrientBySlug } from "@/data/atlas";

export const Route = createFileRoute("/lebensmittel/$slug")({ component: FoodPage });

function FoodPage() {
  const { slug } = Route.useParams();
  const food = foodBySlug(slug);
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
          <span className="chip">Demo</span>
        </div>
        <p className="mt-3 text-muted">{food.summary}</p>
      </header>
      <section className="grid gap-3 sm:grid-cols-2">
        <div className="folio p-5">
          <h2 className="font-serif text-xl text-forest">Europa</h2>
          <p className="mt-2 text-sm leading-relaxed">{food.europeNote}</p>
        </div>
        <div className="folio p-5">
          <h2 className="font-serif text-xl text-forest">Österreich</h2>
          <p className="mt-2 text-sm leading-relaxed">{food.austriaNote}</p>
        </div>
      </section>
      <section className="folio p-5">
        <h2 className="font-serif text-xl text-forest">Nährstoffe</h2>
        <p className="mt-1 text-sm text-muted">Pro 100 g: nicht hinterlegt. Portion und Haushaltsmaß: nicht hinterlegt. Zustand: nicht festgelegt.</p>
        <ul className="mt-3 flex flex-col gap-2">
          {food.nutrientSlugs.map((nutrientSlug) => {
            const nutrient = nutrientBySlug(nutrientSlug);
            if (!nutrient) return null;
            return (
              <li key={nutrient.slug}>
                <Link to="/naehrstoffe/$slug" params={{ slug: nutrient.slug }} className="font-medium text-forest underline decoration-line underline-offset-4">
                  {nutrient.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <details className="folio p-5">
        <summary className="cursor-pointer font-medium text-forest">Was bewusst fehlt</summary>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Keine Sorte, keine Rasse, kein essbarer Anteil, keine Zubereitung und keine Quelle. Fehlende Felder bleiben leer, statt mit geschätzten Werten gefüllt zu werden.
        </p>
      </details>
    </article>
  );
}
