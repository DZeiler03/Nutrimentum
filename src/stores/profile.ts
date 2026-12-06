import { create } from "zustand";
import { persist } from "zustand/middleware";

export type RegionMode = "europe" | "austria";
export type ReferenceGroup = "adult" | "youth" | "child" | "pregnancy" | "lactation";
export type Period = "day" | "week" | "month";
export type Sex = "female" | "male" | "diverse" | "unspecified";
export type OnboardingStatus = "pending" | "skipped" | "done";

export const referenceGroupLabel: Record<ReferenceGroup, string> = {
  adult: "Erwachsene",
  youth: "Jugendliche",
  child: "Kinder",
  pregnancy: "Schwangerschaft",
  lactation: "Stillzeit",
};

export const sexLabel: Record<Sex, string> = {
  female: "Weiblich",
  male: "Männlich",
  diverse: "Divers",
  unspecified: "Keine Angabe",
};

export type ProfileData = {
  ageYears: number | null;
  referenceGroup: ReferenceGroup;
  sex: Sex | null;
  heightCm: number | null;
  weightKg: number | null;
  regionMode: RegionMode;
  preferredPeriod: Period;
  onboardingStatus: OnboardingStatus;
};

type ProfileState = ProfileData & {
  wizardOpen: boolean;
  setAgeYears: (value: number | null) => void;
  setReferenceGroup: (value: ReferenceGroup) => void;
  setSex: (value: Sex | null) => void;
  setHeightCm: (value: number | null) => void;
  setWeightKg: (value: number | null) => void;
  setRegionMode: (value: RegionMode) => void;
  setPreferredPeriod: (value: Period) => void;
  setOnboardingStatus: (value: OnboardingStatus) => void;
  setWizardOpen: (value: boolean) => void;
  replace: (value: ProfileData) => void;
};

export function profileData(state: ProfileData): ProfileData {
  return {
    ageYears: state.ageYears,
    referenceGroup: state.referenceGroup,
    sex: state.sex,
    heightCm: state.heightCm,
    weightKg: state.weightKg,
    regionMode: state.regionMode,
    preferredPeriod: state.preferredPeriod,
    onboardingStatus: state.onboardingStatus,
  };
}

export const useProfile = create<ProfileState>()(
  persist(
    (set) => ({
      ageYears: null,
      referenceGroup: "adult",
      sex: null,
      heightCm: null,
      weightKg: null,
      regionMode: "europe",
      preferredPeriod: "week",
      onboardingStatus: "pending",
      wizardOpen: false,
      setAgeYears: (ageYears) => set({ ageYears }),
      setReferenceGroup: (referenceGroup) => set({ referenceGroup }),
      setSex: (sex) => set({ sex }),
      setHeightCm: (heightCm) => set({ heightCm }),
      setWeightKg: (weightKg) => set({ weightKg }),
      setRegionMode: (regionMode) => set({ regionMode }),
      setPreferredPeriod: (preferredPeriod) => set({ preferredPeriod }),
      setOnboardingStatus: (onboardingStatus) => set({ onboardingStatus }),
      setWizardOpen: (wizardOpen) => set({ wizardOpen }),
      replace: (value) => set(value),
    }),
    {
      name: "ena-profile",
      skipHydration: true,
      partialize: (state) => profileData(state),
    },
  ),
);
