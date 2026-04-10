/* eslint-disable @typescript-eslint/no-explicit-any */
import { toggleSlugOrURI } from "@/lib/utils";
import { z } from "zod";

type Field = {
  name: string;
  type: string;
  default?: any;
  optionalArray?: any[];
  excludeFor?: string;
  isOptional?: boolean;
  required?: boolean;
  isRequired?: boolean;
  hidden?: boolean;
  secureInput?: boolean;
  dependsOn?: string | null;
  min?: number;
  max?: number;
};

export function createFieldSchema(fields: Field[]) {
  const baseSchema: Record<string, any> = {};

  const shouldBeRequired = (field: Field) =>
    !field.isOptional &&
    !field.hidden &&
    !field.excludeFor &&
    (field.required || field.isRequired || field.isOptional === false);

  for (const field of fields) {
    const min = field.min ?? undefined;
    const max = field.max ?? undefined;

    let schema: any;

    switch (field.type) {
      case "string":
      case "text":
        schema = z.string();
        break;

      case "int":
      case "number":
        schema = z
          .number()
          .int(`${field.name} must be an integer`)
          .min(min ?? 1, `${field.name} must be at least ${min}`)
          .max(max ?? 100, `${field.name} must be at most ${max}`);
        break;

      case "bool":
        schema = z.boolean();
        break;

      case "dropdown":
      case "searchableDropdown":
        schema = z.string();
        break;

      case "checkboxes":
      case "[]string":
        schema = z.array(z.string());
        break;

      case "[]number":
        schema = z.array(z.number());
        break;

      case "file":
        schema = z.any().refine((file) => file instanceof File, {
          message: `${field.name} must be a file`,
        });
        break;

      case "color":
        schema = z.string().regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/, {
          message: `${field.name} must be a valid hex color`,
        });
        break;

      case "location":
        schema = z.object({
          lat: z.number(),
          lng: z.number(),
        });
        break;

      case "textArea":
      case "testArea":
        schema = z.string();
        break;

      default:
        schema = z.any(); // fallback
    }

    // Mark all optional here; validate required later
    baseSchema[field.name] = schema.optional();
  }

  // Super refine to enforce required + dependent logic
  const fullSchema = z.object(baseSchema).superRefine((data, ctx) => {
    for (const field of fields) {
      const value = data[field.name];
      const parentValue = field.dependsOn ? data[field.dependsOn] : null;

      const isParentTruthy =
        field.dependsOn &&
        parentValue !== undefined &&
        parentValue !== null &&
        parentValue !== "" &&
        !(typeof parentValue === "boolean" && parentValue === false);

      const isEmpty =
        value === undefined ||
        value === null ||
        value === "" ||
        (Array.isArray(value) && value.length === 0);

      const isRequired = shouldBeRequired(field);

      if (field.dependsOn) {
        // ✅ Fix: if parent is entered, child becomes required
        if (isParentTruthy && isEmpty) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `${toggleSlugOrURI(field.name)} is required because ${field.dependsOn} is selected`,
            path: [field.name],
          });
        }
      } else {
        // regular required fields
        if (isRequired && isEmpty) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `${toggleSlugOrURI(field.name)} is required`,
            path: [field.name],
          });
        }
      }
    }
  });

  return fullSchema;
}
