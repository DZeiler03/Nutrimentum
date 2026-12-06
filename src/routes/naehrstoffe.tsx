import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { storageLabel } from "@/data/atlas";
import { useCatalog } from "@/db/catalog-context";

export const Route = createFileRoute("/naehrstoffe")({ component: NutrientsPage });

function NutrientsPage() {
  const catalog = useCatalog();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("alle");
  const visible = useMemo(
    () =>
      catalog.nutrients.filter((item) => {
        const matchesCategory = category === "alle" || item.category === category;
        const haystack = `${item.name} ${item.summary}`.toLowerCase();
        return matchesCategory && haystack.includes(query.trim().toLowerCase());
      }),
    [catalog.nutrients, category, query],
  );

  return (
    <div className="flex flex-col gap-6">
      <header className="max-w-3xl">
        <p className="eyebrow">Nährstoffatlas</p>
        <h1 className="mt-2 font-serif text-4xl text-forest">Nährstoffe</h1>
        <p className="mt-3 text-muted">
          Kurzbeschreibungen und Speicherhinweise. Jeder Eintrag ist Demo. Referenzwerte, Obergrenzen und Mengen pro 100 g sind nicht hinterlegt.
        </p>
      </header>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input className="field sm:max-w-sm" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nährstoff suchen" aria-label="Nährstoff suchen" />
        <select className="field sm:max-w-xs" value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Kategorie">
          <option value="alle">Alle Kategorien</option>
          {catalog.categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {visible.map((item) => (
          <li key={item.slug}>
            <Link to="/naehrstoffe/$slug" params={{ slug: item.slug }} className="folio block h-full p-5 hover:border-sage">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-serif text-2xl text-forest">{item.name}</h2>
                <span className="chip">Demo</span>
              </div>
              <p className="mt-1 text-xs uppercase tracking-wider text-sage">{item.category}</p>
              <p className="mt-3 text-sm text-muted">{item.summary}</p>
              <p className="mt-3 text-xs text-forest">{storageLabel[item.storageClass]}</p>
            </Link>
          </li>
        ))}
      </ul>
      {visible.length === 0 ? <p className="text-muted">Kein Nährstoff passt zur Suche.</p> : null}
    </div>
  );
}
