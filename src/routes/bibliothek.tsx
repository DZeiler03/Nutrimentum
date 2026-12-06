import { createFileRoute } from "@tanstack/react-router";
import { storageLabel } from "@/data/atlas";
import { useCatalog } from "@/db/catalog-context";

export const Route = createFileRoute("/bibliothek")({ component: LibraryPage });

function LibraryPage() {
  const catalog = useCatalog();
  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <header>
        <p className="eyebrow">Wissensbibliothek</p>
        <h1 className="mt-2 font-serif text-4xl text-forest">Begriffe und Methode</h1>
        <p className="mt-3 text-muted">Wie die App rechnet, sobald echte Werte da sind, und was sie heute bewusst nicht tut.</p>
      </header>
      <section className="folio p-5">
        <h2 className="font-serif text-2xl text-forest">Berechnung</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Liegt ein Nährstoffwert pro 100 g vor, ist die aufgenommene Menge verzehrte Gramm geteilt durch 100, mal diesen Wert. Einheiten werden vor dem Addieren auf eine gemeinsame Masse umgerechnet. Prozent ist aufgenommene Menge geteilt durch den passenden Referenzwert, nie durch die Obergrenze. Ein Bereich ohne einzelnen Wert ergibt kein Prozent. Ein Complete-Zeichen wäre nur dieser Vergleich, kein Nachweis über Speicher oder Aufnahme im Körper. Tage, die nicht als vollständig markiert sind, und vollständig markierte Tage ohne Eintrag gehen nicht als null in den Durchschnitt.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Die Regeln sind getestet. Die Demo-Lebensmittel haben keinen Wert pro 100 g, deshalb bleibt die Anzeige unbekannt, statt eine Beispielzahl zu zeigen.
        </p>
      </section>
      <section className="folio p-5">
        <h2 className="font-serif text-2xl text-forest">Speicherklassen</h2>
        <ul className="mt-3 flex flex-col gap-2 text-sm">
          {Object.entries(storageLabel).map(([key, label]) => (
            <li key={key} className="flex justify-between gap-4 border-b border-line py-2 last:border-0">
              <span className="text-forest">{label}</span>
              <span className="text-muted">{key}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted">Die Klasse erklärt nur. Sie ist keine Messung.</p>
      </section>
      <section className="flex flex-col gap-3">
        {catalog.glossary.map((item) => (
          <article key={item.term} className="folio p-5">
            <h2 className="font-serif text-xl text-forest">{item.term}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
