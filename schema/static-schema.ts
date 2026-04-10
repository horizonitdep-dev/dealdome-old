/* eslint-disable @typescript-eslint/no-explicit-any */
import { z } from "zod";

// Base schema without discountPercentage
const BaseStaticInputSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(80, "Title cannot be longer than 80 characters"),

  description: z
    .string()
    .min(1, "Description is required")
    .max(500, "Description cannot be longer than 500 characters"),

  phoneNumber: z
    .string()
    .regex(
      /^(?:\+971|0)5[0-9]{8}$/,
      "Enter a valid UAE phone number (e.g. +9715XXXXXXXX or 05XXXXXXXX)"
    )
    .min(1, "Phone number is required"),

  deal: z.boolean().default(false),

  add_images: z
    .array(
      z.union([
        z.instanceof(File).refine((file) => file.size > 0, {
          message: "Empty file not allowed",
        }),
        z.string(),
      ])
    )
    .min(3, "At least 3 images are required")
    .max(15, "At most 15 images are allowed"),

  price: z.preprocess(
    (val) =>
      val === "" || val === undefined || val === null ? undefined : Number(val),
    z
      .number({
        required_error: "Price is required",
        invalid_type_error: "Expected a number",
      })
      .int("Price must be a whole number")
  ),

  location: z.object({
    state: z.string().min(1, "State is required"),
    country: z.string().min(1, "Country is required"),
    zipCode: z.string().optional(),
    city: z.string().min(1, "City is required"),
    area: z.string().min(1, "Area is required"),
    address: z.string().optional(),
    coordinates: z.array(z.number()).default([0, 0]),
  }),

  connection_Types: z
    .array(z.enum(["chat", "call", "whatsapp"]))
    .min(1, "At least one connection type is required")
    .default(["call", "chat", "whatsapp"]),
});

// Create dynamic schema based on deal value
export const createStaticInputSchema = (isDeal?: boolean) => {
  if (isDeal) {
    return BaseStaticInputSchema.extend({
      discountPercentage: z.preprocess(
        (val) =>
          val === "" || val === undefined || val === null
            ? undefined
            : Number(val),
        z
          .number({
            invalid_type_error: "Discount must be a number",
            required_error: "Discount is required when deal is active",
          })
          .min(1, "Discount percentage must be at least 1%")
          .max(100, "Discount percentage cannot exceed 100")
      ),
    });
  } else {
    return BaseStaticInputSchema.extend({
      discountPercentage: z
        .preprocess(
          (val) =>
            val === "" || val === undefined || val === null
              ? undefined
              : Number(val),
          z
            .number({
              invalid_type_error: "Discount must be a number",
            })
            .min(1, "Discount percentage must be at least 1%")
            .max(100, "Discount percentage cannot exceed 100")
            .optional()
        )
        .optional(),
    });
  }
};

// Alternative approach using superRefine for more granular control
export const MergedStaticSchema = BaseStaticInputSchema.extend({
  discountPercentage: z
    .preprocess(
      (val) =>
        val === "" || val === undefined || val === null
          ? undefined
          : Number(val),
      z
        .number({
          invalid_type_error: "Discount must be a number",
        })
        .min(1, "Discount percentage must be at least 1%")
        .max(100, "Discount percentage cannot exceed 100")
        .optional()
    )
    .optional(),
}).superRefine((data, ctx) => {
  // Only validate discountPercentage if deal is true
  if (data.deal) {
    if (
      data.discountPercentage === undefined ||
      data.discountPercentage === null ||
      isNaN(data.discountPercentage)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Discount percentage is required when deal is active",
        path: ["discountPercentage"],
      });
    } else if (data.discountPercentage < 1 || data.discountPercentage > 100) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Discount percentage must be between 1 and 100",
        path: ["discountPercentage"],
      });
    }
  }
  // If deal is false, we don't validate discountPercentage at all
});


// Usage example for superRefine approach (recommended):
export type StaticInputType = z.infer<typeof MergedStaticSchema>;

// Helper function to validate data
export const validateStaticInput = (data: any) => {
  return MergedStaticSchema.safeParse(data);
};
