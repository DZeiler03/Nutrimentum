import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { parseBackup, serializeBackup } from "@/lib/backup";
import { getAtlasDb } from "@/db/atlas-db";
import { useReloadCatalog } from "@/db/catalog-context";
import { parseReferenceImport } from "@/domain/references-import";
import { replaceReferences } from "@/db/user-data";
import { profileData, referenceGroupLabel, sexLabel, useProfile, type Period, type ReferenceGroup, type Sex } from "@/stores/profile";
import { useDiary } from "@/stores/diary";

export const Route = createFileRoute("/profil")({ component: ProfilePage });

function ProfilePage() {
  const profile = useProfile();
  const diary = useDiary();
  const reloadCatalog = useReloadCatalog();
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState<string>("");
  const [pendingReferences, setPendingReferences] = useState("");

  function download() {
    const json = serializeBackup(profileData(profile), { entries: diary.entries, completeDays: diary.completeDays });
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ernaehrungsatlas-backup.json";
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Backup wurde erzeugt. Es liegt nur dort, wo Sie es speichern.");
  }

  function onFile(file: File | undefined) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = parseBackup(String(reader.result ?? ""));
      if (!result.ok) {
        setPending("");
        setMessage(result.error);
        return;
      }
      setPending(JSON.stringify(result.file));
      setMessage(`Backup erkannt: ${result.file.diary.entries.length} Einträge. Noch nichts ersetzt.`);
    };
    reader.readAsText(file);
  }

  function confirmImport() {
    const result = parseBackup(pending);
    if (!result.ok) {
      setMessage(result.error);
      return;
    }
    profile.replace(result.file.profile);
    diary.replace(result.file.diary);
    setPending("");
    setMessage("Backup ersetzt Profil und Tagebuch vollständig.");
  }

  function onReferences(file: File | undefined) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = parseReferenceImport(String(reader.result ?? ""));
      if (!result.ok) {
        setPendingReferences("");
        setMessage(result.error);
        return;
      }
      setPendingReferences(String(reader.result ?? ""));
      setMessage(`${result.data.values.length} Referenzwerte erkannt. Sie ersetzen bisher importierte Werte erst nach Bestätigung.`);
    };
    reader.readAsText(file);
  }

  async function confirmReferences() {
    const result = parseReferenceImport(pendingReferences);
    if (!result.ok) {
      setMessage(result.error);
      return;
    }
    const db = getAtlasDb();
    if (!db) {
      setMessage("Die lokale Datenbank ist in diesem Browser nicht verfügbar.");
      return;
    }
    await replaceReferences(db, result.data);
    await reloadCatalog();
    setPendingReferences("");
    setMessage("Importierte Referenzwerte sind gespeichert. Die App hat sie nicht selbst erdacht.");
  }

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <header>
        <p className="eyebrow">Profil und Einstellungen</p>
        <h1 className="mt-2 font-serif text-4xl text-forest">Wen die Tafeln ansprechen</h1>
        <p className="mt-3 text-muted">
          Alter, Geschlecht und Referenzgruppe merkt sich die App lokal, damit später der passende Referenzwert gewählt werden kann. Größe und Gewicht werden gespeichert, gehen aber nur in eine Rechnung ein, wenn die importierte Referenz das vorsieht.
        </p>
      </header>

      <form className="folio grid gap-4 p-5 sm:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
        <label className="flex flex-col gap-1 text-sm">
          Alter in Jahren
          <input
            className="field"
            inputMode="numeric"
            value={profile.ageYears ?? ""}
            placeholder="nicht angegeben"
            onChange={(event) => {
              const raw = event.target.value.trim();
              if (!raw) {
                profile.setAgeYears(null);
                return;
              }
              const value = Number(raw);
              if (Number.isFinite(value) && value > 0 && value < 120) profile.setAgeYears(value);
            }}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Referenzgruppe
          <select
            className="field"
            value={profile.referenceGroup}
            onChange={(event) => profile.setReferenceGroup(event.target.value as ReferenceGroup)}
          >
            {Object.entries(referenceGroupLabel).map(([id, label]) => (
              <option key={id} value={id}>{label}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Geschlecht, optional
          <select
            className="field"
            value={profile.sex ?? ""}
            onChange={(event) => profile.setSex(event.target.value ? (event.target.value as Sex) : null)}
          >
            <option value="">Keine Angabe</option>
            {Object.entries(sexLabel).map(([id, label]) => (
              <option key={id} value={id}>{label}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Körpergröße in cm, optional
          <input
            className="field"
            inputMode="numeric"
            value={profile.heightCm ?? ""}
            placeholder="nicht angegeben"
            onChange={(event) => {
              const raw = event.target.value.trim();
              if (!raw) {
                profile.setHeightCm(null);
                return;
              }
              const value = Number(raw);
              if (Number.isFinite(value) && value > 0 && value < 280) profile.setHeightCm(value);
            }}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Körpergewicht in kg, optional
          <input
            className="field"
            inputMode="decimal"
            value={profile.weightKg ?? ""}
            placeholder="nicht angegeben"
            onChange={(event) => {
              const raw = event.target.value.trim().replace(",", ".");
              if (!raw) {
                profile.setWeightKg(null);
                return;
              }
              const value = Number(raw);
              if (Number.isFinite(value) && value > 0 && value < 400) profile.setWeightKg(value);
            }}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Standardzeitraum
          <select className="field" value={profile.preferredPeriod} onChange={(event) => profile.setPreferredPeriod(event.target.value as Period)}>
            <option value="day">Tag</option>
            <option value="week">Woche</option>
            <option value="month">Monat</option>
          </select>
        </label>
        <p className="text-xs text-muted sm:col-span-2">Kein Gewichtsziel und kein Kaloriendefizit. Größe und Gewicht fließen nur ein, wenn ein importierter Referenzwert das ausdrücklich vorsieht. Region stellen Sie oben über Europa oder Österreich um.</p>
        <button type="button" className="btn btn-quiet sm:col-span-2" onClick={() => profile.setWizardOpen(true)}>Einrichtung erneut öffnen</button>
      </form>

      <section className="folio p-5">
        <h2 className="font-serif text-2xl text-forest">Sicherung</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Browserdaten können gelöscht werden. Exportieren Sie gelegentlich ein Backup. Ein ungültiges Backup wird vollständig abgelehnt, nicht teilweise eingespielt.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary" onClick={download}>JSON exportieren</button>
          <label className="btn btn-quiet">
            Backup wählen
            <input className="sr-only" type="file" accept="application/json,.json" onChange={(event) => onFile(event.target.files?.[0])} />
          </label>
        </div>
        {message ? <p className="mt-4 text-sm text-forest">{message}</p> : null}
        {pending ? (
          <button type="button" className="btn btn-primary mt-3" onClick={confirmImport}>Import jetzt ersetzen</button>
        ) : null}
      </section>

      <section className="folio p-5">
        <h2 className="font-serif text-2xl text-forest">Referenzwerte</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Es ist kein geprüfter Datensatz enthalten. Eine Datei wird nur übernommen, wenn jeder Wert eine Quelle, eine Lizenz und entweder eine Zahl oder einen Bereich hat. Sonst bleibt die Anzeige leer.
        </p>
        <label className="btn btn-quiet mt-4">
          Referenzdatei wählen
          <input className="sr-only" type="file" accept="application/json,.json" onChange={(event) => onReferences(event.target.files?.[0])} />
        </label>
        {pendingReferences ? (
          <button type="button" className="btn btn-primary mt-3" onClick={() => void confirmReferences()}>Referenzwerte ersetzen</button>
        ) : null}
      </section>

      <section className="folio overflow-hidden sm:grid sm:grid-cols-[10rem_1fr]">
        <img src="/illustrations/edelweiss.jpg" alt="Edelweiß, botanische Tafel" className="h-40 w-full object-cover sm:h-full" />
        <div className="p-5">
          <h2 className="font-serif text-xl text-forest">Datenschutz</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Kein Konto, keine Cloud, keine Analyse durch Dritte. Profil und Tagebuch bleiben auf diesem Gerät. Die Illustrationen sind Teil der App und brauchen nach dem Laden keine Verbindung.
          </p>
        </div>
      </section>
    </div>
  );
}
