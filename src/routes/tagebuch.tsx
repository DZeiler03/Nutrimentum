import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { foods } from "@/data/atlas";
import { datesInRange, mealLabel, shiftIso, startOfWeek, todayIso, useDiary, type MealType } from "@/stores/diary";
import { useProfile, type Period } from "@/stores/profile";

export const Route = createFileRoute("/tagebuch")({ component: DiaryPage });

const meals: MealType[] = ["breakfast", "lunch", "dinner", "snack"];

function DiaryPage() {
  const period = useProfile((state) => state.preferredPeriod);
  const setPeriod = useProfile((state) => state.setPreferredPeriod);
  const entries = useDiary((state) => state.entries);
  const completeDays = useDiary((state) => state.completeDays);
  const addEntry = useDiary((state) => state.addEntry);
  const removeEntry = useDiary((state) => state.removeEntry);
  const toggleComplete = useDiary((state) => state.toggleComplete);
  const [date, setDate] = useState(todayIso());
  const [meal, setMeal] = useState<MealType>("breakfast");
  const [foodSlug, setFoodSlug] = useState(foods[0]?.slug ?? "");
  const [grams, setGrams] = useState("100");

  const range = useMemo(() => {
    if (period === "day") return [date];
    if (period === "week") return datesInRange(startOfWeek(date), 7);
    const start = `${date.slice(0, 7)}-01`;
    const cursor = new Date(`${start}T12:00:00`);
    const days: string[] = [];
    while (cursor.getMonth() === Number(date.slice(5, 7)) - 1) {
      const pad = (value: number) => String(value).padStart(2, "0");
      days.push(`${cursor.getFullYear()}-${pad(cursor.getMonth() + 1)}-${pad(cursor.getDate())}`);
      cursor.setDate(cursor.getDate() + 1);
    }
    return days;
  }, [date, period]);

  const inRange = entries.filter((entry) => range.includes(entry.date));
  const dayEntries = entries.filter((entry) => entry.date === date);
  const completeInRange = range.filter((day) => completeDays.includes(day));
  const frequent = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of entries) counts.set(entry.foodSlug, (counts.get(entry.foodSlug) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  }, [entries]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const amount = Number(grams.replace(",", "."));
    if (!foodSlug || !Number.isFinite(amount) || amount <= 0 || amount > 5000) return;
    addEntry({ date, meal, foodSlug, grams: amount });
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="max-w-3xl">
        <p className="eyebrow">Tagebuch · {period === "day" ? "Tag" : period === "week" ? "Woche" : "Monat"}</p>
        <h1 className="mt-2 font-serif text-4xl text-forest">Was Sie gegessen haben</h1>
        <p className="mt-3 text-muted">
          Einträge bleiben in diesem Browser. Eine Nährstoffauswertung in Prozent gibt es erst, wenn geprüfte Werte pro 100 g und ein passender Referenzwert vorliegen. Beides fehlt, deshalb keine Complete-Anzeige.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {(["day", "week", "month"] as Period[]).map((item) => (
            <button key={item} type="button" className={period === item ? "btn btn-primary" : "btn btn-quiet"} onClick={() => setPeriod(item)}>
              {item === "day" ? "Tag" : item === "week" ? "Woche" : "Monat"}
            </button>
          ))}
        </div>
      </header>

      <form onSubmit={submit} className="folio grid gap-3 p-5 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm">
          Datum
          <input className="field" type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Mahlzeit
          <select className="field" value={meal} onChange={(event) => setMeal(event.target.value as MealType)}>
            {meals.map((item) => (
              <option key={item} value={item}>{mealLabel[item]}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Lebensmittel
          <select className="field" value={foodSlug} onChange={(event) => setFoodSlug(event.target.value)}>
            {foods.map((food) => (
              <option key={food.slug} value={food.slug}>{food.name}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Menge in Gramm
          <input className="field" inputMode="decimal" value={grams} onChange={(event) => setGrams(event.target.value)} aria-describedby="gram-hint" />
        </label>
        <p id="gram-hint" className="text-xs text-muted md:col-span-2">Haushaltsmaße sind nicht hinterlegt. Bitte Gramm eintragen.</p>
        <div className="flex flex-wrap gap-2 md:col-span-2">
          <button className="btn btn-primary" type="submit">Eintragen</button>
          <button className="btn btn-quiet" type="button" onClick={() => setDate(shiftIso(date, -1))}>Vorheriger Tag</button>
          <button className="btn btn-quiet" type="button" onClick={() => setDate(shiftIso(date, 1))}>Nächster Tag</button>
        </div>
      </form>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="folio p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-serif text-2xl text-forest">{date}</h2>
            <button type="button" className="btn btn-quiet" onClick={() => toggleComplete(date)} aria-pressed={completeDays.includes(date)}>
              {completeDays.includes(date) ? "Als vollständig markiert" : "Tag vollständig"}
            </button>
          </div>
          {dayEntries.length === 0 ? (
            <p className="mt-4 text-sm text-muted">An diesem Tag ist nichts eingetragen. Das zählt nicht als Aufnahme von null.</p>
          ) : (
            <ul className="mt-4 flex flex-col gap-2">
              {dayEntries.map((entry) => {
                const food = foods.find((item) => item.slug === entry.foodSlug);
                return (
                  <li key={entry.id} className="flex items-center justify-between gap-3 rounded-2xl border border-line px-3 py-2">
                    <span>
                      <span className="block font-medium text-forest">{food?.name ?? "Unbekanntes Lebensmittel"}</span>
                      <span className="text-xs text-muted">{mealLabel[entry.meal]} · {entry.grams} g · Demo-Lebensmittel</span>
                    </span>
                    <button type="button" className="btn btn-quiet" onClick={() => removeEntry(entry.id)}>Löschen</button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <aside className="flex flex-col gap-4">
          <div className="folio p-5">
            <h2 className="font-serif text-xl text-forest">Zeitraum</h2>
            <p className="mt-2 text-sm text-muted">{inRange.length} Einträge, {completeInRange.length} vollständig markierte Tage von {range.length}. Durchschnitt nur aus markierten Tagen wäre hier leer an Nährstoffen.</p>
          </div>
          <div className="folio p-5">
            <h2 className="font-serif text-xl text-forest">Häufig notiert</h2>
            {frequent.length === 0 ? <p className="mt-2 text-sm text-muted">Noch keine Wiederholungen.</p> : (
              <ul className="mt-2 text-sm">
                {frequent.map(([slug, count]) => (
                  <li key={slug} className="flex justify-between gap-3 py-1">
                    <span>{foods.find((food) => food.slug === slug)?.name ?? slug}</span>
                    <span className="tabular-nums text-muted">{count}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}
