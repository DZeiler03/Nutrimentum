import { createFileRoute } from "@tanstack/react-router";
import { glossary, storageLabel } from "@/data/atlas";

export const Route = createFileRoute("/bibliothek")({ component: LibraryPage });

function LibraryPage() {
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
          Liegt ein Nährstoffwert pro 100 g vor, ist die aufgenommene Menge verzehrte Gramm geteilt durch 100, mal diesen Wert. Prozent ist aufgenommene Menge geteilt durch den passenden Referenzwert. Ein Complete-Zeichen wäre nur ein Vergleich mit diesem Referenzwert, kein Nachweis über Speicher oder Aufnahme im Körper. Obergrenzen bleiben ein eigenes Feld. Unvollständige Tage dürfen nicht als null in einen Durchschnitt rutschen.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Heute fehlt der Wert pro 100 g und der Referenzwert. Die Formel wird deshalb nicht mit Beispielzahlen gefüttert.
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
        {glossary.map((item) => (
          <article key={item.term} className="folio p-5">
            <h2 className="font-serif text-xl text-forest">{item.term}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
