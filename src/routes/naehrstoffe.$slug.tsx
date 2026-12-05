import { createFileRoute, Link } from "@tanstack/react-router";
import { foodsForNutrient, nutrientBySlug, regionsForNutrient, storageLabel } from "@/data/atlas";

export const Route = createFileRoute("/naehrstoffe/$slug")({ component: NutrientPage });

function NutrientPage() {
  const { slug } = Route.useParams();
  const nutrient = nutrientBySlug(slug);
  if (!nutrient) {
    return (
      <div>
        <h1 className="font-serif text-3xl text-forest">Nicht gefunden</h1>
        <Link to="/naehrstoffe" className="mt-4 inline-block text-forest underline">Zurück zur Übersicht</Link>
      </div>
    );
  }
  const regions = regionsForNutrient(nutrient.slug);
  const foods = foodsForNutrient(nutrient.slug);

  return (
    <article className="flex max-w-3xl flex-col gap-6">
      <header>
        <p className="eyebrow">{nutrient.category}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="font-serif text-4xl text-forest">{nutrient.name}</h1>
          <span className="chip">Demo · Quelle nicht hinterlegt</span>
        </div>
        <p className="mt-3 text-muted">{nutrient.summary}</p>
      </header>

      <section className="folio p-5">
        <h2 className="font-serif text-2xl text-forest">Speicher</h2>
        <p className="mt-2 text-sm text-forest">{storageLabel[nutrient.storageClass]}</p>
        <p className="mt-2 text-sm leading-relaxed">{nutrient.storageNote}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{nutrient.regularIntake}</p>
      </section>

      <section className="folio p-5">
        <h2 className="font-serif text-2xl text-forest">Referenzwert</h2>
        <p className="mt-2 text-sm text-muted">Für dieses Profil ist kein versionierter Referenzwert hinterlegt. Es wird nichts als 0 und nichts als Zielprozent gezeigt.</p>
      </section>

      <section>
        <h2 className="font-serif text-2xl text-forest">Im Körperatlas</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {regions.map((region) => (
            <li key={region.id}>
              <Link to="/koerper" className="folio flex overflow-hidden">
                <img src={region.image} alt="" className="h-24 w-24 object-cover" />
                <span className="flex flex-col justify-center px-4">
                  <span className="font-medium text-forest">{region.name}</span>
                  <span className="text-xs text-muted">{region.short}</span>
                </span>
              </Link>
            </li>
          ))}
          {regions.length === 0 ? <li className="text-sm text-muted">Keine Körperfunktion verknüpft.</li> : null}
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl text-forest">Lebensmittelbeispiele</h2>
        <p className="mt-1 text-sm text-muted">Ohne Menge pro 100 g und ohne Portion.</p>
        <ul className="mt-3 flex flex-col gap-2">
          {foods.map((food) => (
            <li key={food.slug}>
              <Link to="/lebensmittel/$slug" params={{ slug: food.slug }} className="folio block px-4 py-3">
                <span className="font-medium text-forest">{food.name}</span>
                <span className="mt-1 block text-xs text-muted">{food.group} · Menge nicht hinterlegt</span>
              </Link>
            </li>
          ))}
          {foods.length === 0 ? <li className="text-sm text-muted">Keine Beispiele hinterlegt.</li> : null}
        </ul>
      </section>

      <details className="folio p-5">
        <summary className="cursor-pointer font-medium text-forest">Datenqualität</summary>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Dieser Text ist eine Orientierung für die Oberfläche. Er ist nicht aus DGE, ÖGE oder EFSA übernommen und trägt keine Lizenzangabe, weil keine Quelle importiert wurde.
        </p>
      </details>
    </article>
  );
}
