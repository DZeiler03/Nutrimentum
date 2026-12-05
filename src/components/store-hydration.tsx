import { useEffect } from "react";
import { useDiary } from "@/stores/diary";
import { useProfile } from "@/stores/profile";

export function StoreHydration() {
  useEffect(() => {
    void useProfile.persist.rehydrate();
    void useDiary.persist.rehydrate();
  }, []);
  return null;
}
