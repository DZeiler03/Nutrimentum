import { createFileRoute, Link } from "@tanstack/react-router";
import { useCatalog } from "@/db/catalog-context";
import { referenceGroupLabel, useProfile } from "@/stores/profile";
import { startOfWeek, datesInRange, todayIso, useDiary } from "@/stores/diary";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const catalog = useCatalog();
  const profile = useProfile();
  const entries = useDiary((state) => state.entries);
  const completeDays = useDiary((state) => state.completeDays);
  const today = todayIso();
  const week = datesInRange(startOfWeek(today), 7);
  const weekEntries = entries.filter((entry) => week.includes(entry.date));
  const completeInWeek = week.filter((day) => completeDays.includes(day)).length;
  const plates = catalog.bodyRegions.slice(0, 4);

  return (
    <div className="flex flex-col gap-10">
      <section className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow">Naturatlas · {profile.regionMode === "austria" ? "Österreich" : "Europa"}</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-forest sm:text-5xl">
            Was der Körper braucht, und wo es herkommt.
          </h1>
          <p className="mt-4 max-w-xl text-muted">
            Ein stiller Atlas zu Nährstoffen, Lebensmitteln und Körperfunktionen. Profil: {referenceGroupLabel[profile.referenceGroup]}
            {profile.ageYears ? `, ${profile.ageYears} Jahre` : ""}. Referenzwerte in Zahlen sind noch nicht hinterlegt und werden nicht erfunden.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/koerper" className="btn btn-primary">Körperatlas öffnen</Link>
            <Link to="/tagebuch" className="btn btn-quiet">Lebensmittel notieren</Link>
          </div>
        </div>
        <Link to="/koerper" className="folio block overflow-hidden p-3" aria-label="Zur Körpertafel">
          <img src="/illustrations/body.jpg" alt="Aquarelltafel eines menschlichen Körpers" className="max-h-[36rem] w-full rounded-2xl object-cover object-top" />
        </Link>
      </section>

      <section className="folio overflow-hidden">
        <img src="/illustrations/still-life.jpg" alt="Aquarell mit Gemüse, Apfel, Walnüssen, Brot, Milch, Lachs und Edelweiß" className="h-56 w-full object-cover sm:h-72" />
        <div className="flex flex-wrap items-end justify-between gap-3 p-5">
          <div>
            <p className="eyebrow">Lebensmittel</p>
            <h2 className="font-serif text-2xl text-forest">Europäische Tafel, ohne erfundene Nährwerte</h2>
          </div>
          <Link to="/lebensmittel" className="btn btn-quiet">Zum Lebensmittelatlas</Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <article className="folio p-5">
          <p className="eyebrow">Diese Woche</p>
          <p className="mt-2 font-serif text-3xl tabular-nums text-forest">{weekEntries.length}</p>
          <p className="text-sm text-muted">Tagebucheinträge. Keine Nährstoffsumme, solange Messwerte fehlen.</p>
        </article>
        <article className="folio p-5">
          <p className="eyebrow">Vollständig erfasst</p>
          <p className="mt-2 font-serif text-3xl tabular-nums text-forest">{completeInWeek} / 7</p>
          <p className="text-sm text-muted">Nur Tage, die Sie selbst als vollständig markieren. Leere Tage zählen nicht als null.</p>
        </article>
        <article className="folio p-5">
          <p className="eyebrow">Bestand</p>
          <p className="mt-2 font-serif text-3xl tabular-nums text-forest">{catalog.nutrients.length}</p>
          <p className="text-sm text-muted">{catalog.foods.length} Lebensmittelbeispiele, alle als Demo gekennzeichnet.</p>
        </article>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <h2 className="font-serif text-2xl text-forest">Körpertafeln</h2>
          <Link to="/koerper" className="text-sm font-medium text-forest underline decoration-line underline-offset-4">Alle Bereiche</Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {plates.map((region) => (
            <li key={region.id}>
              <Link to="/koerper" className="folio block overflow-hidden">
                <img src={region.image} alt="" className="aspect-square w-full object-cover" />
                <span className="block px-3 py-3">
                  <span className="block font-medium text-forest">{region.name}</span>
                  <span className="text-xs text-muted">{region.short}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
