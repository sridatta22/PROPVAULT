import { createContext, useContext, useState, useCallback, ReactNode } from "react";

const STORAGE_KEY = "propvault_recently_viewed";
const MAX_ITEMS = 6;

interface RecentlyViewedContextType {
  recentlyViewed: string[];
  addViewed: (id: string) => void;
  clearViewed: () => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType>({
  recentlyViewed: [],
  addViewed: () => {},
  clearViewed: () => {},
});

function loadStored(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function RecentlyViewedProvider({ children }: { children: ReactNode }) {
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(loadStored);

  const addViewed = useCallback((id: string) => {
    setRecentlyViewed((prev) => {
      const deduped = [id, ...prev.filter((v) => v !== id)].slice(0, MAX_ITEMS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(deduped));
      return deduped;
    });
  }, []);

  const clearViewed = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setRecentlyViewed([]);
  }, []);

  return (
    <RecentlyViewedContext.Provider value={{ recentlyViewed, addViewed, clearViewed }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() {
  return useContext(RecentlyViewedContext);
}
