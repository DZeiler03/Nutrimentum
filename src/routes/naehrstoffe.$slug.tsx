import { createFileRoute, Link } from "@tanstack/react-router";
import { storageLabel } from "@/data/atlas";
import { useCatalog } from "@/db/catalog-context";
import { referenceKindLabel, selectReference } from "@/domain/reference";
import { todayIso } from "@/stores/diary";
import { useProfile } from "@/stores/profile";

export const Route = createFileRoute("/naehrstoffe/$slug")({ component: NutrientPage });

function NutrientPage() {
  const { slug } = Route.useParams();
  const catalog = useCatalog();
  const profile = useProfile();
  const nutrient = catalog.nutrients.find((item) => item.slug === slug);
  if (!nutrient) {
    return (
      <div>
        <h1 className="font-serif text-3xl text-forest">Nicht gefunden</h1>
        <Link to="/naehrstoffe" className="mt-4 inline-block text-forest underline">Zurück zur Übersicht</Link>
      </div>
    );
  }
  const regions = catalog.bodyRegions.filter((region) => region.functions.some((fn) => fn.nutrientSlugs.includes(nutrient.slug)));
  const foods = catalog.foods.filter((food) => food.nutrientSlugs.includes(nutrient.slug));
  const onDate = todayIso();
  const intake = selectReference(catalog.references, {
    nutrientSlug: nutrient.slug,
    group: profile.referenceGroup,
    ageYears: profile.ageYears,
    onDate,
    kind: "intake",
    sex: profile.sex,
  });
  const upper = selectReference(catalog.references, {
    nutrientSlug: nutrient.slug,
    group: profile.referenceGroup,
    ageYears: profile.ageYears,
    onDate,
    kind: "ul",
    sex: profile.sex,
  });
  const intakeSource = catalog.sources.find((source) => source.id === intake?.sourceId);
  const upperSource = catalog.sources.find((source) => source.id === upper?.sourceId);

  return (
    <article className="flex max-w-3xl flex-col gap-6">
      <header>
        <p className="eyebrow">{nutrient.category}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="font-serif text-4xl text-forest">{nutrient.name}</h1>
          <span className="chip">{nutrient.dataQuality === "missing" ? "Nicht hinterlegt" : "Demo · Quelle nicht hinterlegt"}</span>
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
        {intake ? (
          <div className="mt-2 text-sm leading-relaxed">
            <p>{referenceKindLabel[intake.kind]} · Version {intake.version}</p>
            <p className="mt-1">
              {intake.value === null
                ? `Bereich ${intake.valueMin}–${intake.valueMax} ${intake.unit}. Daraus wird kein Prozentziel.`
                : `${intake.value} ${intake.unit}`}
            </p>
            <p className="mt-1 text-muted">{intakeSource ? `${intakeSource.title}, ${intakeSource.publisher}` : "Quelle fehlt zur Anzeige."}</p>
            {intake.basis === "per-kg" ? <p className="mt-2 text-muted">Dieser Wert gilt je Kilogramm Körpergewicht. Ohne gespeichertes Gewicht wird er nicht umgerechnet.</p> : null}
            {intake.basis === "per-cm" ? <p className="mt-2 text-muted">Dieser Wert gilt je Zentimeter Körpergröße. Ohne gespeicherte Größe wird er nicht umgerechnet.</p> : null}
          </div>
        ) : (
          <p className="mt-2 text-sm text-muted">Für dieses Profil ist kein versionierter Referenzwert hinterlegt. Es wird nichts als 0 und nichts als Zielprozent gezeigt.</p>
        )}
        <h3 className="mt-4 text-sm font-semibold text-forest">Obergrenze</h3>
        {upper ? (
          <p className="mt-1 text-sm text-muted">
            {upper.value ?? `${upper.valueMin}–${upper.valueMax}`} {upper.unit}. {upperSource ? upperSource.title : "Quelle fehlt."} Eine Überschreitung des Referenzwerts ist nicht automatisch eine Überschreitung dieser Grenze.
          </p>
        ) : (
          <p className="mt-1 text-sm text-muted">Keine Obergrenze hinterlegt. Sie wird nicht aus dem Referenzwert abgeleitet.</p>
        )}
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
        <summary className="cursor-pointer font-medium text-forest">Datenqualität und Wechselwirkungen</summary>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Dieser Text ist eine Orientierung für die Oberfläche. Er ist nicht aus DGE, ÖGE oder EFSA übernommen und trägt keine Lizenzangabe, weil keine Quelle importiert wurde.
        </p>
        <ul className="mt-3 flex flex-col gap-2 text-sm">
          {catalog.interactions.filter((item) => item.nutrientSlugs.includes(nutrient.slug)).map((item) => (
            <li key={item.id}>
              <span className="font-medium text-forest">{item.title}</span>
              <span className="mt-1 block text-muted">{item.evidence}</span>
            </li>
          ))}
          {catalog.interactions.some((item) => item.nutrientSlugs.includes(nutrient.slug)) ? null : (
            <li className="text-muted">Keine Wechselwirkung verknüpft.</li>
          )}
        </ul>
      </details>
    </article>
  );
}
