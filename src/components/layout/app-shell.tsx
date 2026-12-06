import { Link, useRouterState } from "@tanstack/react-router";
import {
  Apple,
  BookOpen,
  CalendarDays,
  LayoutDashboard,
  Leaf,
  Library,
  Menu,
  Notebook,
  PersonStanding,
  Settings,
  Waypoints,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { RegionToggle } from "@/components/region-toggle";
import { Onboarding } from "@/components/onboarding/onboarding";
import { useProfile } from "@/stores/profile";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/naehrstoffe", label: "Nährstoffatlas", icon: Leaf },
  { to: "/lebensmittel", label: "Lebensmittelatlas", icon: Apple },
  { to: "/saison", label: "Saisonkalender", icon: CalendarDays },
  { to: "/kombinationen", label: "Kombinationen", icon: Waypoints },
  { to: "/koerper", label: "Körperatlas", icon: PersonStanding },
  { to: "/tagebuch", label: "Tagebuch", icon: Notebook },
  { to: "/wissen", label: "Ernährungswissen", icon: BookOpen },
  { to: "/bibliothek", label: "Bibliothek", icon: Library },
  { to: "/profil", label: "Profil", icon: Settings },
] as const;

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return (
    <ul className="flex flex-col gap-1">
      {links.map((link) => {
        const active = link.to === "/" ? pathname === "/" : pathname === link.to || pathname.startsWith(`${link.to}/`);
        const Icon = link.icon;
        return (
          <li key={link.to}>
            <Link
              to={link.to}
              onClick={onNavigate}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-2xl px-3 text-sm",
                active ? "bg-cream text-forest" : "text-cream/90 hover:bg-cream/10",
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span>{link.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Brand() {
  const austria = useProfile((state) => state.regionMode) === "austria";
  return (
    <Link to="/" className="mb-6 flex items-center gap-3 px-1">
      <img
        src={austria ? "/illustrations/edelweiss.jpg" : "/illustrations/still-life.jpg"}
        alt=""
        className="size-11 rounded-full object-cover ring-1 ring-cream/40"
      />
      <span>
        <span className="block font-serif text-lg leading-tight text-cream">Ernährungsatlas</span>
        <span className="block text-xs text-cream/70">{austria ? "Österreich" : "Europa"}</span>
      </span>
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [offline, setOffline] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const sync = () => setOffline(!navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-dvh lg:flex">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col bg-forest px-4 py-6 text-cream lg:flex">
        <Brand />
        <nav className="min-h-0 flex-1 overflow-y-auto pr-1" aria-label="Hauptnavigation">
          <NavList />
        </nav>
        <p className="mt-4 px-3 text-xs leading-relaxed text-cream/70">
          Lokal in diesem Browser. Keine medizinische Diagnose.
        </p>
      </aside>

      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" className="absolute inset-0 bg-ink/50" aria-label="Menü schließen" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-64 flex-col bg-forest px-4 py-6 text-cream">
            <div className="mb-4 flex items-start justify-between">
              <Brand />
              <button type="button" className="grid size-11 place-items-center rounded-full text-cream" onClick={() => setOpen(false)} aria-label="Schließen">
                <X className="size-5" />
              </button>
            </div>
            <nav className="overflow-y-auto" aria-label="Hauptnavigation">
              <NavList onNavigate={() => setOpen(false)} />
            </nav>
          </div>
        </div>
      ) : null}

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-line/80 bg-cream/90 px-4 py-3 backdrop-blur-md sm:px-8">
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line text-forest lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Menü öffnen"
          >
            <Menu className="size-5" />
          </button>
          <p className="hidden font-serif text-lg text-forest lg:block">Europäischer Ernährungsatlas</p>
          <div className="ml-auto flex items-center gap-2">
            {offline ? <span className="chip">Offline</span> : <span className="chip">Lokal</span>}
            <RegionToggle />
          </div>
        </header>
        <main className="px-4 py-6 sm:px-8 sm:py-10">{children}</main>
      </div>
      <Onboarding />
    </div>
  );
}
