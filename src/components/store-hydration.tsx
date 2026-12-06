import { useEffect } from "react";
import { getAtlasDb, seedIfEmpty } from "@/db/atlas-db";
import { persistDiary, persistProfile, readUser } from "@/db/user-data";
import { useDiary } from "@/stores/diary";
import { profileData, useProfile } from "@/stores/profile";

export function StoreHydration() {
  useEffect(() => {
    let unsubDiary = () => {};
    let unsubProfile = () => {};
    let cancelled = false;
    void (async () => {
      await useProfile.persist.rehydrate();
      await useDiary.persist.rehydrate();
      const db = getAtlasDb();
      if (!db || cancelled) return;
      await seedIfEmpty(db);
      const stored = await readUser(db);
      if (cancelled) return;
      if (stored.profile) {
        const current = useProfile.getState();
        useProfile.getState().replace(
          profileData({
            ...current,
            ...stored.profile,
            sex: stored.profile.sex ?? null,
            heightCm: stored.profile.heightCm ?? null,
            onboardingStatus: stored.profile.onboardingStatus ?? "skipped",
          }),
        );
      } else {
        await persistProfile(db, profileData(useProfile.getState()));
      }
      if (stored.diary.entries.length > 0 || stored.diary.completeDays.length > 0) {
        useDiary.getState().replace(stored.diary);
      } else {
        const state = useDiary.getState();
        await persistDiary(db, { entries: state.entries, completeDays: state.completeDays });
      }
      if (cancelled) return;
      unsubProfile = useProfile.subscribe((state) => {
        void persistProfile(db, profileData(state));
      });
      unsubDiary = useDiary.subscribe((state) => {
        void persistDiary(db, { entries: state.entries, completeDays: state.completeDays });
      });
    })();
    return () => {
      cancelled = true;
      unsubDiary();
      unsubProfile();
    };
  }, []);
  return null;
}
