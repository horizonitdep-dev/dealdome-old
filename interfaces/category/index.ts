export interface Field {
  name: string;
  type:
    | "searchableDropdown"
    | "dropdown"
    | "selectableTabs"
    | "bool"
    | "int"
    | "number"
    | "string"
    | "file"
    | "location"
    | "[]string"
    | "[]number"
    | "text"
    | "checkboxes"
    | "image"
    | "selection"
    | "textArea"
    | "color"
    | "testArea";
  defaultValue: string | number | string[] | undefined;
  optionalArray?: string[];
  optionalMapOfArray?: Record<string, string[]>;
  description?: string;
  isOptional?: boolean;
  secureInput?: boolean;
  isSecure?: boolean;
  requires?: boolean;
  dependsOn?: string;
  singleImage?: boolean;
  min?: number;
  max?: number;
}

export interface ParentCategory {
  _id: string;
  name: string;
  desc: string;
  icon: string;
  banner: string;
  image: string;
  fields: Field[];
  childIDs: string[];
  bgColor: string;
  mobileImage: string;
  children: SubCategory[]; // adjust based on your children structure
  createdAt: string;
  updatedAt: string;
}
export interface SubCategory {
  parentID: string;
  _id: string;
  name: string;
  desc: string;
  icon: string;
  banner: string;
  image: string;
  fields: Field[];
  childIDs: string[];
  bgColor: string;
  mobileImage: string;
  children: SubCategory[]; // adjust based on your children structure
  createdAt: string;
  updatedAt: string;
}

export interface CategoriesApiResponse {
  statusCode: number;
  timestamp: string;
  data: {
    categories: SubCategory[];
    total: number;
  };
}
