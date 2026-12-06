import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useCatalog } from "@/db/catalog-context";
import { filterSeasons } from "@/domain/season";
import { useProfile } from "@/stores/profile";

export const Route = createFileRoute("/saison")({ component: SeasonPage });

const months = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];

function SeasonPage() {
  const catalog = useCatalog();
  const regionMode = useProfile((state) => state.regionMode);
  const austria = regionMode === "austria";
  const [month, setMonth] = useState(new Date().getMonth());
  const [group, setGroup] = useState("alle");
  const rows = filterSeasons(catalog.seasons, { month: month + 1, regionMode, group });
  const freshnessLabel = { harvest: "Frische Ernte", stored: "Lagerware" };
  const productionLabel = { open: "Freiland", protected: "Geschützter Anbau", unknown: "Anbauform nicht angegeben" };

  return (
    <div className="flex flex-col gap-6">
      <header className="max-w-3xl">
        <p className="eyebrow">Saisonkalender · {austria ? "Österreich" : "Europa"}</p>
        <h1 className="mt-2 font-serif text-4xl text-forest">Saison</h1>
        <p className="mt-3 text-muted">
          Es ist kein quellenbasierter Ernte-, Lager- oder Anbaudatensatz für Europa oder Österreich hinterlegt. Der FAO Crop Calendar (CC BY 4.0, Länderstand der Tabelle 2021) wurde geprüft: keines der 57 Länder ist europäisch, Österreich fehlt. Daraus wird nichts als europäische oder österreichische Saison übernommen. Tierische Lebensmittel bekommen hier keine Erntesaison. Im Österreich-Modus zählen nur Sätze mit Region Österreich.
        </p>
      </header>
      <div className="folio overflow-hidden">
        <img src="/illustrations/still-life.jpg" alt="" className="h-52 w-full object-cover" />
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm">
            Monat
            <select className="field" value={month} onChange={(event) => setMonth(Number(event.target.value))}>
              {months.map((name, index) => (
                <option key={name} value={index}>{name}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Gruppe
            <select className="field" value={group} onChange={(event) => setGroup(event.target.value)}>
              <option value="alle">Obst, Gemüse, Kräuter, Pilze</option>
              <option value="obst">Obst</option>
              <option value="gemuese">Gemüse</option>
              <option value="kraeuter">Kräuter</option>
              <option value="pilze">Pilze</option>
            </select>
          </label>
        </div>
      </div>
      <section className="folio p-6">
        <h2 className="font-serif text-2xl text-forest">{months[month]}</h2>
        {rows.length === 0 ? (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Für {months[month]} und die Region {austria ? "Österreich" : "Europa"}
            {group === "alle" ? "" : " in der gewählten Gruppe"} liegt kein Verfügbarkeitsdatensatz vor. Tierische Lebensmittel haben hier keine Erntesaison.
          </p>
        ) : (
          <ul className="mt-4 flex flex-col gap-3">
            {rows.map((row) => {
              const food = catalog.foods.find((item) => item.slug === row.foodSlug);
              return (
                <li key={`${row.foodSlug}-${row.freshness}-${row.production}`} className="rounded-2xl border border-line px-4 py-3 text-sm">
                  <span className="font-medium text-forest">{food?.name ?? row.foodSlug}</span>
                  <span className="mt-1 block text-muted">{freshnessLabel[row.freshness]} · {productionLabel[row.production]}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
