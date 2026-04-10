/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { createContext, useContext, useState } from "react";
import { Category } from "@/types/categories";
import { ReraFormData } from "@/schema/rera-schema";
import { StaticInputType } from "@/schema/static-schema";

interface EditAdContextValue {
  adData: any;
  setAdData: React.Dispatch<React.SetStateAction<any>>;

  brand: string | null;
  setBrand: React.Dispatch<React.SetStateAction<string | null>>;

  showStaticForm: boolean;
  setShowStaticForm: React.Dispatch<React.SetStateAction<boolean>>;

  staticData: StaticInputType | null;
  setStaticData: React.Dispatch<React.SetStateAction<StaticInputType | null>>;

  currentCategory: Category | undefined;
  setCurrentCategory: React.Dispatch<
    React.SetStateAction<Category | undefined>
  >;

  pathSegments: string[] | undefined;
  setPathSegments: React.Dispatch<React.SetStateAction<string[] | undefined>>;

  isPaidCategory: boolean;
  reraFormData: ReraFormData;
  setReraFormData: (data: ReraFormData) => void;

  resetAllForms: () => void;
}

const EditAdContext = createContext<EditAdContextValue | undefined>(undefined);

export const useEditAdContext = () => {
  const context = useContext(EditAdContext);

  if (!context)
    throw new Error("useEditAdContext must be used within EditAdProvider");
  return context;
};

export const EditAdProvider = ({ children }: { children: React.ReactNode }) => {
  const [staticData, setStaticData] = useState<StaticInputType | null>(null);
  const [brand, setBrand] = useState<string | null>(null);
  const [showStaticForm, setShowStaticForm] = useState(false);
  const [adData, setAdData] = useState<Record<string, any>>({});
  const [currentCategory, setCurrentCategory] = useState<Category | undefined>(
    undefined
  );
  const [pathSegments, setPathSegments] = useState<string[] | undefined>(
    undefined
  );
  const [reraFormData, setReraFormDataState] = useState<ReraFormData>({
    userType: "RERA_LANDLORD",
    reraName: "",
    reraTitleDeedNumber: "",
    propertyStatus: "incomplete",
  });

  const setReraFormData = (data: ReraFormData) => {
    setReraFormDataState(data);
  };

  const clearReraFormData = () => {
    setReraFormDataState({
      userType: "RERA_LANDLORD",
      reraName: "",
      reraTitleDeedNumber: "",
      propertyStatus: "incomplete",
    });
  };

  const resetAllForms = () => {
    setStaticData(null);
    setBrand(null);
    setShowStaticForm(false);
    setAdData({});
    setCurrentCategory(undefined);
    setPathSegments(undefined);
    clearReraFormData();
  };

  const isPaidCategory =
    pathSegments?.includes("real estate") ||
    pathSegments?.includes("vehicles") ||
    false;

  return (
    <EditAdContext.Provider
      value={{
        adData,
        setAdData,
        reraFormData,
        setReraFormData,
        resetAllForms,
        staticData,
        setStaticData,
        brand,
        setBrand,
        showStaticForm,
        setShowStaticForm,
        currentCategory,
        setCurrentCategory,
        pathSegments,
        setPathSegments,
        isPaidCategory,
      }}
    >
      {children}
    </EditAdContext.Provider>
  );
};
