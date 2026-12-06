import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useCatalog } from "@/db/catalog-context";
import { orderFoodsForRegion } from "@/domain/region";
import { useProfile } from "@/stores/profile";

export const Route = createFileRoute("/lebensmittel")({ component: FoodsPage });

function FoodsPage() {
  const catalog = useCatalog();
  const austria = useProfile((state) => state.regionMode) === "austria";
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("alle");
  const visible = useMemo(() => {
    const filtered = catalog.foods.filter((food) => {
      const matchesGroup = group === "alle" || food.group === group;
      const haystack = `${food.name} ${food.summary} ${food.group}`.toLowerCase();
      return matchesGroup && haystack.includes(query.trim().toLowerCase());
    });
    return orderFoodsForRegion(filtered, austria ? "austria" : "europe");
  }, [austria, catalog.foods, group, query]);

  return (
    <div className="flex flex-col gap-6">
      <header className="max-w-3xl">
        <p className="eyebrow">Lebensmittelatlas · {austria ? "Österreich hervorgehoben" : "Europa"}</p>
        <h1 className="mt-2 font-serif text-4xl text-forest">Lebensmittel</h1>
        <p className="mt-3 text-muted">
          Der Österreich-Modus blendet europäische Einträge nicht aus. Er sortiert nur Beispiele nach vorn, die als hier anbaubar oder erzeugt gekennzeichnet sind. Alle Angaben sind Demo.
        </p>
      </header>
      <img src="/illustrations/still-life.jpg" alt="" className="folio h-48 w-full object-cover sm:h-64" />
      <div className="flex flex-col gap-3 sm:flex-row">
        <input className="field sm:max-w-sm" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Lebensmittel suchen" aria-label="Lebensmittel suchen" />
        <select className="field sm:max-w-xs" value={group} onChange={(event) => setGroup(event.target.value)} aria-label="Gruppe">
          <option value="alle">Alle Gruppen</option>
          {catalog.foodGroups.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {visible.map((food) => (
          <li key={food.slug}>
            <Link to="/lebensmittel/$slug" params={{ slug: food.slug }} className="folio block h-full p-5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-serif text-2xl text-forest">{food.name}</h2>
                <span className="chip">Demo</span>
              </div>
              <p className="mt-1 text-xs uppercase tracking-wider text-sage">{food.group}</p>
              <p className="mt-3 text-sm text-muted">{food.summary}</p>
              {austria && food.austriaEmphasis ? <p className="mt-3 text-xs text-forest">Im Österreich-Modus hervorgehoben</p> : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
