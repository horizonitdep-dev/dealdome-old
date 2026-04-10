import { create } from "zustand";

// Define the state and actions
type ViewType = "grid" | "list";
type SortType = "date" | "name" | "popularity" | "latest" | "oldest";

interface ListState {
  sort: SortType;
  view: ViewType;
  setSort: (sort: SortType) => void;
  setView: (view: ViewType) => void;
  toggleView: () => void;
}

// Create the Zustand store
export const useListActionStore = create<ListState>((set, get) => ({
  sort: "date",
  view: "grid",
  setSort: (sort) => set({ sort }),
  setView: (view) => set({ view }),
  toggleView: () => {
    const { view } = get();
    set({ view: view === "grid" ? "list" : "grid" });
  },
}));
