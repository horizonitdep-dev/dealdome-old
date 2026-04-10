/* eslint-disable @typescript-eslint/no-explicit-any */
// contexts/AdCreationContext.tsx
"use client";
import { createContext, useContext, useState } from "react";

interface LocationData {
  country: string;
  state: string;
  city: string;
  area: string;
}

interface AdCreationContextType {
  locationData: LocationData | undefined;
  setLocationData: (data: LocationData) => void;
  selectedCategoryId: string;
  selectedBrandID: string | undefined | null;
  formData: Record<string, any>;
  setCategoryId: (id: string) => void;
  setBrandID: (brand: string) => void;
  updateFormData: (data: Record<string, any>) => void;
  reset: () => void;
}

const AdCreationContext = createContext<AdCreationContextType>(null!);

export function AdCreationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const [selectedBrandID, setSelectedBrandID] = useState<string | null>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [locationData, setLocationData] = useState<LocationData>();

  const updateFormData = (data: Record<string, any>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const reset = () => {
    setSelectedCategoryId("");
    setSelectedBrandID(null);
    setFormData({});
  };

  return (
    <AdCreationContext.Provider
      value={{
        selectedCategoryId,
        selectedBrandID,
        setLocationData,
        locationData,
        formData,
        setCategoryId: setSelectedCategoryId,
        setBrandID: setSelectedBrandID,
        updateFormData,
        reset,
      }}
    >
      {children}
    </AdCreationContext.Provider>
  );
}

export function useAdCreation() {
  return useContext(AdCreationContext);
}
