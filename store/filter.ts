/* eslint-disable @typescript-eslint/no-explicit-any */

import { create } from "zustand";

type RangeFilter = { from?: number | string; to?: number | string };
type FilterValue = string[] | boolean | RangeFilter;

type StaticFields = {
  deal?: boolean;
  fromDate?: string;
  toDate?: string;
  topChoice?: boolean;
  priceFrom?: string;
  priceTo?: string;
  city?: string;
  neighbourhood?: string;
  age?: number;
  adsPosted?: string;
  distance?: number;
};

type FilterStore = {
  filters: Record<string, FilterValue>;
  staticFields: StaticFields;
  toggleCheckbox: (field: string, value: string) => void;
  toggleSwitch: (field: string) => void;
  removeFilterField: (field: string) => void;
  setRangeFilter: (field: string, from: string, to: string) => void;
  setStaticField: <K extends keyof StaticFields>(
    field: K,
    value: StaticFields[K]
  ) => void;
  getRequestBody: () => Record<string, any>;
  getStaticFields: () => Record<string, any>;
  resetFilters: () => void;
};

export const useFilterStore = create<FilterStore>((set, get) => ({
  filters: {},
  staticFields: {},

  toggleCheckbox: (field, value) =>
    set((state) => {
      const existing = state.filters[field] as string[] | undefined;
      const newValues = existing?.includes(value)
        ? existing.filter((v) => v !== value)
        : [...(existing || []), value];

      const newFilters = { ...state.filters };
      if (newValues.length === 0) {
        delete newFilters[field];
      } else {
        newFilters[field] = newValues;
      }
      return { filters: newFilters };
    }),

  setRangeFilter: (field, from, to) =>
    set((state) => {
      const hasValue = from !== "" || to !== "";
      const newFilters = { ...state.filters };

      if (hasValue) {
        newFilters[field] = {
          ...(from !== "" ? { from } : {}),
          ...(to !== "" ? { to } : {}),
        };
      } else {
        delete newFilters[field];
      }

      return { filters: newFilters };
    }),

  toggleSwitch: (field) =>
    set((state) => {
      const current = state.filters[field];
      const newValue = typeof current === "boolean" ? !current : true;

      const newFilters = { ...state.filters };
      if (newValue === false) {
        delete newFilters[field];
      } else {
        newFilters[field] = newValue;
      }

      return { filters: newFilters };
    }),

  removeFilterField: (field) =>
    set((state) => {
      const newFilters = { ...state.filters };
      delete newFilters[field];
      return { filters: newFilters };
    }),

  setStaticField: (field, value) =>
    set((state) => ({
      staticFields: {
        ...state.staticFields,
        [field]: value,
      },
    })),

  getRequestBody: () => {
    const { filters, staticFields } = get();
    return {
      ...filters,
      ...staticFields,
    };
  },

  getStaticFields: () => {
    const { staticFields } = get();
    return { ...staticFields };
  },
  resetFilters: () =>
    set(() => ({
      filters: {},
      staticFields: {},
    })),
}));
