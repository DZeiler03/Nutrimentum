import { create } from "zustand";
import { persist } from "zustand/middleware";

export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export type DiaryEntry = {
  id: string;
  date: string;
  meal: MealType;
  foodSlug: string;
  grams: number;
};

type DiaryState = {
  entries: DiaryEntry[];
  completeDays: string[];
  addEntry: (entry: Omit<DiaryEntry, "id">) => void;
  updateEntry: (id: string, entry: Omit<DiaryEntry, "id">) => void;
  removeEntry: (id: string) => void;
  toggleComplete: (date: string) => void;
  replace: (value: { entries: DiaryEntry[]; completeDays: string[] }) => void;
};

export const mealLabel: Record<MealType, string> = {
  breakfast: "Frühstück",
  lunch: "Mittagessen",
  dinner: "Abendessen",
  snack: "Zwischenmahlzeit",
};

export const useDiary = create<DiaryState>()(
  persist(
    (set) => ({
      entries: [],
      completeDays: [],
      addEntry: (entry) =>
        set((state) => ({
          entries: [{ ...entry, id: crypto.randomUUID() }, ...state.entries],
        })),
      updateEntry: (id, entry) =>
        set((state) => ({
          entries: state.entries.map((item) => (item.id === id ? { ...item, ...entry, id } : item)),
        })),
      removeEntry: (id) => set((state) => ({ entries: state.entries.filter((item) => item.id !== id) })),
      toggleComplete: (date) =>
        set((state) => ({
          completeDays: state.completeDays.includes(date)
            ? state.completeDays.filter((item) => item !== date)
            : [...state.completeDays, date],
        })),
      replace: (value) => set(value),
    }),
    { name: "ena-diary", skipHydration: true },
  ),
);

export function todayIso() {
  const date = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function shiftIso(iso: string, days: number) {
  const date = new Date(`${iso}T12:00:00`);
  date.setDate(date.getDate() + days);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function startOfWeek(iso: string) {
  const date = new Date(`${iso}T12:00:00`);
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  return shiftIso(iso, diff);
}

export function datesInRange(start: string, count: number) {
  return Array.from({ length: count }, (_, index) => shiftIso(start, index));
}
