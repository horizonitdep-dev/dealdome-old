// stores/usePaginationStore.ts
import { create } from "zustand";

type PaginationStore = {
  page: number;
  limit: number;
  totalResults: number;
  setPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  setTotalResults: (total: number) => void;
};

export const usePaginationStore = create<PaginationStore>((set, get) => ({
  page: 1,
  limit: 10,
  totalResults: 0,

  setPage: (page) => set({ page }),

  nextPage: () => {
    const { page, limit, totalResults } = get();
    const totalPages = Math.ceil(totalResults / limit);
    if (page < totalPages) set({ page: page + 1 });
  },

  prevPage: () => {
    const { page } = get();
    if (page > 1) set({ page: page - 1 });
  },

  setTotalResults: (total) => set({ totalResults: total }),
}));
