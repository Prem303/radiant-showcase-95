import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { PALETTE_STORAGE_KEY, type PaletteId } from "@/lib/themes";

type PaletteContextValue = {
  palette: PaletteId;
  setPalette: (id: PaletteId) => void;
};

const PaletteContext = createContext<PaletteContextValue | null>(null);

export function PaletteProvider({ children }: { children: ReactNode }) {
  const [palette, setPaletteState] = useState<PaletteId>("cyber");

  useEffect(() => {
    const saved = localStorage.getItem(PALETTE_STORAGE_KEY) as PaletteId | null;
    if (saved && ["cyber", "aurora", "ember", "ocean", "noir"].includes(saved)) {
      setPaletteState(saved);
      document.documentElement.setAttribute("data-palette", saved);
    } else {
      document.documentElement.setAttribute("data-palette", "cyber");
    }
  }, []);

  const setPalette = useCallback((id: PaletteId) => {
    setPaletteState(id);
    document.documentElement.setAttribute("data-palette", id);
    localStorage.setItem(PALETTE_STORAGE_KEY, id);
  }, []);

  const value = useMemo(() => ({ palette, setPalette }), [palette, setPalette]);

  return <PaletteContext.Provider value={value}>{children}</PaletteContext.Provider>;
}

export function usePalette() {
  const ctx = useContext(PaletteContext);
  if (!ctx) throw new Error("usePalette must be used within PaletteProvider");
  return ctx;
}
