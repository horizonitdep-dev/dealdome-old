import { CategoriesApiResponse } from "@/interfaces/category";
import { categoriesQueries } from "@/react-queries/categories";
import { axiosInstance } from "@/services/api-client";

export const getCategories = async (): Promise<CategoriesApiResponse> => {
  const response = await axiosInstance.get(
    categoriesQueries.categories.endpoint
  );
  return response.data;
};

export const getCategoriesTree = async (): Promise<CategoriesApiResponse> => {
  const response = await axiosInstance.get(
    categoriesQueries.categoriesTree.endpoint
  );
  return response.data;
};

export const getCategoryFields = async (): Promise<CategoriesApiResponse> => {
  const response = await axiosInstance.get(
    categoriesQueries.categoryFields.endpoint
  );
  return response.data;
};

export const getCategoryById = async (
  id: string
): Promise<CategoriesApiResponse> => {
  const response = await axiosInstance.get(
    categoriesQueries.categoryById.endpoint.replace(":id", id)
  );
  return response.data;
};

export const deleteCategory = async (id: string): Promise<void> => {
  const response = await axiosInstance.delete(
    categoriesQueries.deleteCategory.endpoint.replace(":id", id)
  );
  return response.data;
};
