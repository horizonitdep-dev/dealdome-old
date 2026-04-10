/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { createContext, useContext, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Category } from "@/types/categories";
import { useQuery } from "@tanstack/react-query";
import { categoriesQueries } from "@/react-queries/categories";
import { getCategoriesTree } from "@/app/api/category";
import { ReraFormData } from "@/schema/rera-schema";
import { StaticInputType } from "@/schema/static-schema";

interface PostAdContextValue {
  adData: any;
  setAdData: React.Dispatch<React.SetStateAction<any>>;

  brand: string | null;
  setBrand: React.Dispatch<React.SetStateAction<string | null>>;

  showStaticForm: boolean;
  setShowStaticForm: React.Dispatch<React.SetStateAction<boolean>>;

  staticData: StaticInputType | null;
  setStaticData: React.Dispatch<React.SetStateAction<StaticInputType | null>>;

  currentCategory: Category | undefined;
  pathSegments: string[] | undefined;
  isLoading: boolean;
  isPaidCategory: boolean;
  error: any;
  reraFormData: ReraFormData;
  setReraFormData: (data: ReraFormData) => void;

  resetAllForms: () => void;
}

const PostAdContext = createContext<PostAdContextValue | undefined>(undefined);

export const usePostAdContext = () => {
  const context = useContext(PostAdContext);

  if (!context)
    throw new Error("usePostAdContext must be used within PostAdProvider");
  return context;
};

export const PostAdProvider = ({ children }: { children: React.ReactNode }) => {
  const [staticData, setStaticData] = useState<StaticInputType | null>(null);
  const [brand, setBrand] = useState<string | null>(null);
  const [showStaticForm, setShowStaticForm] = useState(false);
  const [adData, setAdData] = useState<Record<string, any>>({});
  const { categories: categoryParams } = useParams();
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
    setAdData({}); // reset ad data
    clearReraFormData();
  };

  const {
    data,
    error,
    isFetching: isLoading,
  } = useQuery({
    queryKey: [categoriesQueries.categoriesTree.key],
    queryFn: getCategoriesTree,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const pathSegments = useMemo(
    () => ((categoryParams as string[]) || []).map(decodeURIComponent),
    [categoryParams]
  );

  const isPaidCategory =
    pathSegments.includes("real estate") || pathSegments.includes("vehicles");

  const currentCategory = useMemo(() => {
    if (!data?.data) return undefined;

    let current: Category | any = undefined;
    for (const segment of pathSegments) {
      const children = current ? current.children : data.data;
      current = children?.find((c: Category) => c.name === segment);
      if (!current) break;
    }

    return current;
  }, [pathSegments, data]);

  // type StaticSchemaType = z.infer<typeof staticSchema>;

  // const staticMethods = useForm<z.infer<typeof StaticInputSchema>>({
  //   resolver: zodResolver(StaticInputSchema),
  //   mode: "onChange",
  //   defaultValues: {
  //     userType: "LANDLORD",
  //   },
  // });

  return (
    <PostAdContext.Provider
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
        isPaidCategory,
        pathSegments,
        isLoading,
        error,
      }}
    >
      {children}
    </PostAdContext.Provider>
  );
};
