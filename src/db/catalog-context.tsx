import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { getAtlasDb, seedIfEmpty } from "@/db/atlas-db";
import { readCatalog, type Catalog } from "@/db/read-catalog";
import { staticCatalog } from "@/db/static-catalog";

const CatalogContext = createContext<Catalog>(staticCatalog());
const ReloadContext = createContext<() => Promise<void>>(async () => {});

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<Catalog>(staticCatalog);
  const reload = useCallback(async () => {
    const db = getAtlasDb();
    if (!db) return;
    await seedIfEmpty(db);
    setCatalog(await readCatalog(db));
  }, []);

  useEffect(() => {
    let cancelled = false;
    void reload().catch(() => {
      if (!cancelled) setCatalog(staticCatalog());
    });
    return () => {
      cancelled = true;
    };
  }, [reload]);

  return (
    <ReloadContext.Provider value={reload}>
      <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>
    </ReloadContext.Provider>
  );
}

export function useCatalog() {
  return useContext(CatalogContext);
}

export function useReloadCatalog() {
  return useContext(ReloadContext);
}
