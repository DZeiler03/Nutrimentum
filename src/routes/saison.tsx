import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useProfile } from "@/stores/profile";

export const Route = createFileRoute("/saison")({ component: SeasonPage });

const months = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];

function SeasonPage() {
  const austria = useProfile((state) => state.regionMode) === "austria";
  const [month, setMonth] = useState(new Date().getMonth());
  const [group, setGroup] = useState("alle");

  return (
    <div className="flex flex-col gap-6">
      <header className="max-w-3xl">
        <p className="eyebrow">Saisonkalender · {austria ? "Österreich" : "Europa"}</p>
        <h1 className="mt-2 font-serif text-4xl text-forest">Saison</h1>
        <p className="mt-3 text-muted">
          Es sind keine quellenbasierten Saisonzeiten hinterlegt. Der Kalender zeigt deshalb keine erfundenen Erntemonate, keine Lagerware und keinen geschützten Anbau.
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
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Für {months[month]} und die Region {austria ? "Österreich" : "Europa"}
          {group === "alle" ? "" : " in der gewählten Gruppe"} liegt kein Verfügbarkeitsdatensatz vor. Tierische Lebensmittel haben hier keine Erntesaison.
        </p>
      </section>
    </div>
  );
}
