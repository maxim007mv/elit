import { create } from "zustand";
import { appData, OverallAnalytics, CategoryAnalytics } from "../data";

interface StoreState {
  overall: OverallAnalytics;
  categories: Record<string, CategoryAnalytics>;
}

export const useStore = create<StoreState>(() => ({
  overall: appData.overall,
  categories: appData.categories,
}));
