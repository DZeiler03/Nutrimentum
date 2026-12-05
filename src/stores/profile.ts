import { create } from "zustand";
import { persist } from "zustand/middleware";

export type RegionMode = "europe" | "austria";
export type ReferenceGroup = "adult" | "youth" | "child" | "pregnancy" | "lactation";
export type Period = "day" | "week" | "month";

export const referenceGroupLabel: Record<ReferenceGroup, string> = {
  adult: "Erwachsene",
  youth: "Jugendliche",
  child: "Kinder",
  pregnancy: "Schwangerschaft",
  lactation: "Stillzeit",
};

type ProfileState = {
  ageYears: number | null;
  referenceGroup: ReferenceGroup;
  weightKg: number | null;
  regionMode: RegionMode;
  preferredPeriod: Period;
  setAgeYears: (value: number | null) => void;
  setReferenceGroup: (value: ReferenceGroup) => void;
  setWeightKg: (value: number | null) => void;
  setRegionMode: (value: RegionMode) => void;
  setPreferredPeriod: (value: Period) => void;
  replace: (value: Pick<ProfileState, "ageYears" | "referenceGroup" | "weightKg" | "regionMode" | "preferredPeriod">) => void;
};

export const useProfile = create<ProfileState>()(
  persist(
    (set) => ({
      ageYears: null,
      referenceGroup: "adult",
      weightKg: null,
      regionMode: "europe",
      preferredPeriod: "week",
      setAgeYears: (ageYears) => set({ ageYears }),
      setReferenceGroup: (referenceGroup) => set({ referenceGroup }),
      setWeightKg: (weightKg) => set({ weightKg }),
      setRegionMode: (regionMode) => set({ regionMode }),
      setPreferredPeriod: (preferredPeriod) => set({ preferredPeriod }),
      replace: (value) => set(value),
    }),
    { name: "ena-profile", skipHydration: true },
  ),
);
