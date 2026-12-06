import { useEffect, useState } from "react";
import { referenceGroupLabel, sexLabel, useProfile, type ReferenceGroup, type Sex } from "@/stores/profile";

const steps = [
  {
    key: "welcome",
    art: "/illustrations/onboarding-welcome.jpg",
    video: "/illustrations/onboarding-welcome.mp4",
    eyebrow: "Willkommen",
    title: "Ein stiller Atlas, nur für Sie",
    text: "Nährstoffe, Lebensmittel und der Körper. Was Sie hier angeben, bleibt in diesem Browser. Nichts davon ist eine Diagnose.",
  },
  {
    key: "age",
    art: "/illustrations/onboarding-welcome.jpg",
    eyebrow: "Alter",
    title: "Wie viele Jahre dürfen wir uns merken?",
    text: "Optional. Ohne Alter bleibt ein Referenzwert leer, statt einen Erwachsenenwert zu raten.",
  },
  {
    key: "group",
    art: "/illustrations/onboarding-group.jpg",
    eyebrow: "Einordnung",
    title: "Wen die späteren Werte ansprechen",
    text: "Geschlecht und Referenzgruppe helfen nur, wenn eine Quelle genau danach unterscheidet. Beides darf offen bleiben.",
  },
  {
    key: "weight",
    art: "/illustrations/onboarding-weight.jpg",
    eyebrow: "Gewicht",
    title: "Körpergewicht, wenn Sie möchten",
    text: "Optional. Es wird nicht für ein Ziel und nicht für Kalorien benutzt. Nur ein Referenzwert, der ausdrücklich je Kilogramm gilt, darf es später verwenden.",
  },
  {
    key: "height",
    art: "/illustrations/onboarding-height.jpg",
    eyebrow: "Größe",
    title: "Körpergröße, ebenfalls frei",
    text: "Optional. Die Größe bleibt ungenutzt, bis eine Quelle sie wirklich verlangt.",
  },
  {
    key: "done",
    art: "/illustrations/onboarding-done.jpg",
    eyebrow: "Fertig",
    title: "Das reicht schon",
    text: "Sie können alles später im Profil ändern oder die Einrichtung erneut öffnen.",
  },
] as const;

function parseOptional(raw: string, max: number) {
  const trimmed = raw.trim().replace(",", ".");
  if (!trimmed) return { ok: true as const, value: null };
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0 || value >= max) return { ok: false as const, value: null };
  return { ok: true as const, value };
}

export function Onboarding() {
  const status = useProfile((state) => state.onboardingStatus);
  const wizardOpen = useProfile((state) => state.wizardOpen);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const migrate = () => {
      try {
        const raw = localStorage.getItem("ena-profile");
        if (raw) {
          const parsed = JSON.parse(raw) as { state?: Record<string, unknown> };
          if (parsed.state && !("onboardingStatus" in parsed.state) && useProfile.getState().onboardingStatus === "pending") {
            useProfile.getState().setOnboardingStatus("skipped");
          }
        }
      } catch {
        // Ein beschädigter Speicher soll die Atlas-Seiten nicht blockieren.
      }
      setHydrated(true);
    };
    if (useProfile.persist.hasHydrated()) migrate();
    return useProfile.persist.onFinishHydration(migrate);
  }, []);

  if (!hydrated || (status !== "pending" && !wizardOpen)) return null;
  return <Wizard />;
}

function Wizard() {
  const profile = useProfile();
  const [step, setStep] = useState(0);
  const [age, setAge] = useState(profile.ageYears?.toString() ?? "");
  const [weight, setWeight] = useState(profile.weightKg?.toString() ?? "");
  const [height, setHeight] = useState(profile.heightCm?.toString() ?? "");
  const [error, setError] = useState("");
  const [reduceMotion, setReduceMotion] = useState(false);
  const current = steps[step] ?? steps[0];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  function commit() {
    const parsedAge = parseOptional(age, 120);
    const parsedWeight = parseOptional(weight, 400);
    const parsedHeight = parseOptional(height, 280);
    if (!parsedAge.ok || !parsedWeight.ok || !parsedHeight.ok) {
      setError("Bitte eine gültige Zahl oder das Feld leer lassen.");
      return false;
    }
    profile.setAgeYears(parsedAge.value);
    profile.setWeightKg(parsedWeight.value);
    profile.setHeightCm(parsedHeight.value);
    setError("");
    return true;
  }

  function closeAs(next: "skipped" | "done") {
    if (!commit()) return;
    profile.setOnboardingStatus(next);
    profile.setWizardOpen(false);
  }

  function forward() {
    if (!commit()) return;
    if (step === steps.length - 1) {
      profile.setOnboardingStatus("done");
      profile.setWizardOpen(false);
      return;
    }
    setStep((value) => value + 1);
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-ink/35 p-3 sm:place-items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <div className="folio onboarding-card flex max-h-[calc(100dvh-1.5rem)] w-full max-w-lg flex-col overflow-hidden">
        <div className="onboarding-art relative shrink-0">
          {step === 0 && !reduceMotion ? (
            <video className="h-52 w-full object-cover sm:h-64" autoPlay muted loop playsInline poster={current.art}>
              <source src="/illustrations/onboarding-welcome.mp4" type="video/mp4" />
            </video>
          ) : (
            <img src={current.art} alt="" className="h-52 w-full object-cover sm:h-64" />
          )}
          <button type="button" className="btn btn-quiet absolute right-3 top-3 bg-paper/90" onClick={() => closeAs("skipped")}>
            Später
          </button>
        </div>
        <div key={current.key} className="onboarding-step flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5">
          <div className="flex gap-1" aria-hidden="true">
            {steps.map((item, index) => (
              <span key={item.key} className={index === step ? "h-1.5 flex-1 rounded-full bg-ochre" : "h-1.5 flex-1 rounded-full bg-line"} />
            ))}
          </div>
          <p className="eyebrow">Schritt {step + 1} von {steps.length} · {current.eyebrow}</p>
          <h2 id="onboarding-title" className="font-serif text-3xl text-forest">{current.title}</h2>
          <p className="text-sm leading-relaxed text-muted">{current.text}</p>
          {current.key === "age" ? (
            <label className="flex flex-col gap-1 text-sm">
              Alter in Jahren
              <input className="field" inputMode="numeric" value={age} placeholder="leer lassen ist in Ordnung" onChange={(event) => setAge(event.target.value)} />
            </label>
          ) : null}
          {current.key === "group" ? (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                {(["female", "male", "diverse", "unspecified"] as Sex[]).map((item) => (
                  <button key={item} type="button" className={profile.sex === item ? "btn btn-primary" : "btn btn-quiet"} onClick={() => profile.setSex(profile.sex === item ? null : item)}>
                    {sexLabel[item]}
                  </button>
                ))}
              </div>
              <label className="flex flex-col gap-1 text-sm">
                Referenzgruppe
                <select className="field" value={profile.referenceGroup} onChange={(event) => profile.setReferenceGroup(event.target.value as ReferenceGroup)}>
                  {Object.entries(referenceGroupLabel).map(([id, label]) => (
                    <option key={id} value={id}>{label}</option>
                  ))}
                </select>
              </label>
            </div>
          ) : null}
          {current.key === "weight" ? (
            <label className="flex flex-col gap-1 text-sm">
              Kilogramm
              <input className="field" inputMode="decimal" value={weight} placeholder="keine Angabe" onChange={(event) => setWeight(event.target.value)} />
            </label>
          ) : null}
          {current.key === "height" ? (
            <label className="flex flex-col gap-1 text-sm">
              Zentimeter
              <input className="field" inputMode="numeric" value={height} placeholder="keine Angabe" onChange={(event) => setHeight(event.target.value)} />
            </label>
          ) : null}
          {error ? <p className="text-sm text-forest">{error}</p> : null}
          <div className="mt-auto flex gap-2 pt-2">
            <button type="button" className="btn btn-quiet" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>
              Zurück
            </button>
            <button type="button" className="btn btn-primary" onClick={forward}>
              {step === steps.length - 1 ? "Speichern" : "Weiter"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
