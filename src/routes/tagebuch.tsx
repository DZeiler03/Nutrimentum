import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { useCatalog } from "@/db/catalog-context";
import { diaryToCsv } from "@/domain/diary-csv";
import { coverage, exceedsUpper, percentOfIntake, periodAverage, sumNutrient } from "@/domain/nutrition";
import { selectReference } from "@/domain/reference";
import { datesInRange, mealLabel, shiftIso, startOfWeek, todayIso, useDiary, type MealType } from "@/stores/diary";
import { useProfile, type Period } from "@/stores/profile";

export const Route = createFileRoute("/tagebuch")({ component: DiaryPage });

const meals: MealType[] = ["breakfast", "lunch", "dinner", "snack"];

function DiaryPage() {
  const catalog = useCatalog();
  const period = useProfile((state) => state.preferredPeriod);
  const setPeriod = useProfile((state) => state.setPreferredPeriod);
  const referenceGroup = useProfile((state) => state.referenceGroup);
  const ageYears = useProfile((state) => state.ageYears);
  const sex = useProfile((state) => state.sex);
  const weightKg = useProfile((state) => state.weightKg);
  const heightCm = useProfile((state) => state.heightCm);
  const entries = useDiary((state) => state.entries);
  const completeDays = useDiary((state) => state.completeDays);
  const addEntry = useDiary((state) => state.addEntry);
  const updateEntry = useDiary((state) => state.updateEntry);
  const removeEntry = useDiary((state) => state.removeEntry);
  const toggleComplete = useDiary((state) => state.toggleComplete);
  const [date, setDate] = useState(todayIso());
  const [meal, setMeal] = useState<MealType>("breakfast");
  const [foodSlug, setFoodSlug] = useState(catalog.foods[0]?.slug ?? "");
  const [grams, setGrams] = useState("100");
  const [editingId, setEditingId] = useState<string | null>(null);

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

  const preparationFor = (slug: string) => catalog.foods.find((food) => food.slug === slug)?.preparation ?? "unspecified";
  const dayLines = dayEntries.map((entry) => ({ foodSlug: entry.foodSlug, grams: entry.grams, preparation: preparationFor(entry.foodSlug) }));
  const daySlugs = [...new Set(dayEntries.flatMap((entry) => catalog.foods.find((food) => food.slug === entry.foodSlug)?.nutrientSlugs ?? []))];
  const dayTotals = daySlugs.map((slug) => {
    const intake = sumNutrient(dayLines, catalog.compositions, slug);
    const reference = selectReference(catalog.references, {
      nutrientSlug: slug,
      group: referenceGroup,
      ageYears,
      onDate: date,
      kind: "intake",
      sex,
    });
    return {
      slug,
      name: catalog.nutrients.find((item) => item.slug === slug)?.name ?? slug,
      intake,
      reference,
      upper: selectReference(catalog.references, {
        nutrientSlug: slug,
        group: referenceGroup,
        ageYears,
        onDate: date,
        kind: "ul",
        sex,
      }),
    };
  });
  const periodRows = useMemo(() => {
    const slugs = [
      ...new Set(
        entries
          .filter((entry) => range.includes(entry.date))
          .flatMap((entry) => catalog.foods.find((food) => food.slug === entry.foodSlug)?.nutrientSlugs ?? []),
      ),
    ];
    return slugs.map((slug) => {
      const average = periodAverage({
        nutrientSlug: slug,
        compositions: catalog.compositions,
        days: range.map((day) => ({
          date: day,
          loggedComplete: completeDays.includes(day),
          lines: entries
            .filter((entry) => entry.date === day)
            .map((entry) => ({ foodSlug: entry.foodSlug, grams: entry.grams, preparation: preparationFor(entry.foodSlug) })),
        })),
      });
      const reference = selectReference(catalog.references, {
        nutrientSlug: slug,
        group: referenceGroup,
        ageYears,
        onDate: date,
        kind: "intake",
        sex,
      });
      return {
        slug,
        name: catalog.nutrients.find((item) => item.slug === slug)?.name ?? slug,
        average,
        percent: percentOfIntake(average.average, average.unit, reference, { weightKg, heightCm }),
      };
    });
  }, [ageYears, catalog.compositions, catalog.foods, catalog.nutrients, catalog.references, completeDays, date, entries, heightCm, range, referenceGroup, sex, weightKg]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const amount = Number(grams.replace(",", "."));
    if (!foodSlug || !Number.isFinite(amount) || amount <= 0 || amount > 5000) return;
    if (editingId) updateEntry(editingId, { date, meal, foodSlug, grams: amount });
    else addEntry({ date, meal, foodSlug, grams: amount });
    setEditingId(null);
  }

  function downloadCsv() {
    const csv = diaryToCsv(
      entries,
      (slug) => catalog.foods.find((food) => food.slug === slug)?.name ?? slug,
      (entry) => {
        const food = catalog.foods.find((item) => item.slug === entry.foodSlug);
        if (!food) return false;
        return food.nutrientSlugs.every((slug) => {
          const intake = sumNutrient(
            [{ foodSlug: entry.foodSlug, grams: entry.grams, preparation: preparationFor(entry.foodSlug) }],
            catalog.compositions,
            slug,
          );
          return !intake.unknown;
        });
      },
    );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tagebuch.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="max-w-3xl">
        <p className="eyebrow">Tagebuch · {period === "day" ? "Tag" : period === "week" ? "Woche" : "Monat"}</p>
        <h1 className="mt-2 font-serif text-4xl text-forest">Was Sie gegessen haben</h1>
        <p className="mt-3 text-muted">
          Einträge bleiben in diesem Browser. Prozent vergleicht die Aufnahme mit dem Referenzwert, nie mit der Obergrenze. Complete erscheint ab 100 %. Liegt kein Referenzwert vor, bleibt das Prozent leer.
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
            {catalog.foods.map((food) => (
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
          <button className="btn btn-primary" type="submit">{editingId ? "Änderung speichern" : "Eintragen"}</button>
          {editingId ? (
            <button className="btn btn-quiet" type="button" onClick={() => setEditingId(null)}>Abbrechen</button>
          ) : null}
          <button className="btn btn-quiet" type="button" onClick={() => setDate(shiftIso(date, -1))}>Vorheriger Tag</button>
          <button className="btn btn-quiet" type="button" onClick={() => setDate(shiftIso(date, 1))}>Nächster Tag</button>
          <button className="btn btn-quiet" type="button" onClick={downloadCsv}>CSV exportieren</button>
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
                const food = catalog.foods.find((item) => item.slug === entry.foodSlug);
                return (
                  <li key={entry.id} className="flex items-center justify-between gap-3 rounded-2xl border border-line px-3 py-2">
                    <span>
                      <span className="block font-medium text-forest">{food?.name ?? "Unbekanntes Lebensmittel"}</span>
                      <span className="text-xs text-muted">{mealLabel[entry.meal]} · {entry.grams} g · {preparationFor(entry.foodSlug)}</span>
                    </span>
                    <span className="flex gap-2">
                      <button
                        type="button"
                        className="btn btn-quiet"
                        onClick={() => {
                          setEditingId(entry.id);
                          setDate(entry.date);
                          setMeal(entry.meal);
                          setFoodSlug(entry.foodSlug);
                          setGrams(String(entry.grams));
                        }}
                      >
                        Ändern
                      </button>
                      <button type="button" className="btn btn-quiet" onClick={() => removeEntry(entry.id)}>Löschen</button>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
          {dayTotals.length > 0 ? (
            <ul className="mt-4 flex flex-col gap-1 text-sm">
              {dayTotals.map((item) => {
                const percent = percentOfIntake(item.intake.amount, item.intake.unit, item.reference, { weightKg, heightCm });
                const state = coverage(percent);
                const amount = item.intake.unknown || item.intake.amount === null ? "unbekannt" : `${item.intake.amount} ${item.intake.unit}`;
                return (
                  <li key={item.slug} className="flex flex-col gap-1 border-t border-line py-2">
                    <span className="flex justify-between gap-3">
                      <span>{item.name}</span>
                      <span className="text-muted">{amount}</span>
                    </span>
                    <span className="flex flex-wrap items-center gap-2 text-xs text-muted">
                      {state.state === "missing" ? "Referenzwert nicht hinterlegt" : null}
                      {state.state === "below" ? `${Math.round(state.percent)} % des Referenzwerts` : null}
                      {state.state === "met" || state.state === "above" ? <span className="chip">Complete</span> : null}
                      {state.state === "above" ? `${Math.round(state.excess)} Prozentpunkte über dem Referenzwert` : null}
                      {exceedsUpper(item.intake.amount, item.intake.unit, item.upper) === true ? <span className="chip">Obergrenze überschritten</span> : null}
                      {exceedsUpper(item.intake.amount, item.intake.unit, item.upper) === false ? "Unter der Obergrenze" : null}
                      {item.upper === null || item.upper.value === null ? "Obergrenze nicht hinterlegt" : null}
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
        <aside className="flex flex-col gap-4">
          <div className="folio p-5">
            <h2 className="font-serif text-xl text-forest">Zeitraum</h2>
            <p className="mt-2 text-sm text-muted">{inRange.length} Einträge, {completeInRange.length} vollständig markierte Tage von {range.length}. Unvollständige Tage und leere vollständige Tage gehen nicht als null in den Durchschnitt.</p>
            {periodRows.length > 0 ? (
              <ul className="mt-3 flex flex-col gap-1 text-sm">
                {periodRows.map((item) => {
                  const state = coverage(item.percent);
                  const amount = item.average.unknown || item.average.average === null ? "Durchschnitt unbekannt" : `${item.average.average} ${item.average.unit}`;
                  return (
                    <li key={item.slug} className="flex flex-col gap-1 py-1">
                      <span className="flex justify-between gap-3">
                        <span>{item.name}</span>
                        <span className="text-muted">{amount}</span>
                      </span>
                      <span className="text-xs text-muted">
                        {state.state === "below" ? `${Math.round(state.percent)} % des Tagesreferenzwerts` : null}
                        {state.state === "met" ? "Complete" : null}
                        {state.state === "above" ? `Complete · ${Math.round(state.excess)} Prozentpunkte über dem Tagesreferenzwert` : null}
                        {state.state === "missing" && item.average.average !== null ? "Referenzwert fehlt" : null}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
          <div className="folio p-5">
            <h2 className="font-serif text-xl text-forest">Häufig notiert</h2>
            {frequent.length === 0 ? <p className="mt-2 text-sm text-muted">Noch keine Wiederholungen.</p> : (
              <ul className="mt-2 text-sm">
                {frequent.map(([slug, count]) => (
                  <li key={slug} className="flex justify-between gap-3 py-1">
                    <span>{catalog.foods.find((food) => food.slug === slug)?.name ?? slug}</span>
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
