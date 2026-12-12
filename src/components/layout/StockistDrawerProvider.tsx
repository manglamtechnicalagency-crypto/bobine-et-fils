"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { StockistCity } from "@/types/brand";
import type { StockistDrawerProviderProps } from "@/types/components";

export interface OpenStockistDrawerOptions {
  trade?: boolean;
}

export interface StockistDrawerContextValue {
  isOpen: boolean;
  activeCity: StockistCity;
  tradeFocused: boolean;
  openDrawer: (city?: StockistCity, options?: OpenStockistDrawerOptions) => void;
  closeDrawer: () => void;
  setActiveCity: (city: StockistCity) => void;
}

const StockistDrawerContext = createContext<StockistDrawerContextValue | null>(
  null
);

export function StockistDrawerProvider({
  children,
}: StockistDrawerProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCity, setActiveCity] = useState<StockistCity>("All");
  const [tradeFocused, setTradeFocused] = useState(false);

  const openDrawer = useCallback(
    (city: StockistCity = "All", options?: OpenStockistDrawerOptions) => {
      setActiveCity(city);
      setTradeFocused(Boolean(options?.trade));
      setIsOpen(true);
    },
    []
  );

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
    setTradeFocused(false);
  }, []);

  const value = useMemo<StockistDrawerContextValue>(
    () => ({
      isOpen,
      activeCity,
      tradeFocused,
      openDrawer,
      closeDrawer,
      setActiveCity,
    }),
    [isOpen, activeCity, tradeFocused, openDrawer, closeDrawer]
  );

  return (
    <StockistDrawerContext.Provider value={value}>
      {children}
    </StockistDrawerContext.Provider>
  );
}

export function useStockistDrawer(): StockistDrawerContextValue {
  const context = useContext(StockistDrawerContext);
  if (!context) {
    throw new Error(
      "useStockistDrawer must be used within a StockistDrawerProvider"
    );
  }
  return context;
}
