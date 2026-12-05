import { Flower2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { useProfile, type RegionMode } from "@/stores/profile";

const options: { id: RegionMode; label: string }[] = [
  { id: "europe", label: "Europa" },
  { id: "austria", label: "Österreich" },
];

export function RegionToggle() {
  const mode = useProfile((state) => state.regionMode);
  const setMode = useProfile((state) => state.setRegionMode);

  return (
    <div className="inline-flex rounded-full border border-line bg-paper p-1" role="group" aria-label="Region">
      {options.map((option) => {
        const active = mode === option.id;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => setMode(option.id)}
            className={cn(
              "inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-medium transition-colors",
              active ? "bg-forest text-cream" : "text-forest hover:bg-foam",
            )}
          >
            {option.id === "austria" ? (
              active ? (
                <img src="/illustrations/edelweiss.jpg" alt="" className="size-5 rounded-full object-cover" />
              ) : (
                <Flower2 className="size-4" aria-hidden="true" />
              )
            ) : null}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
