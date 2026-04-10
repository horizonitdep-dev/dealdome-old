import { countryCodes, phonePatterns } from "@/constants/country-codes";
import { z } from "zod";

// Phone validation function
const validatePhoneForCountry = (phone: string, countryCode: string) => {
  const cleanPhone = phone.replace(/\D/g, ""); // Remove non-digits
  const pattern = phonePatterns[countryCode];

  if (!pattern) {
    return { isValid: false, message: "Unsupported country code" };
  }

  if (!pattern.test(cleanPhone)) {
    const countryInfo = countryCodes.find((c) => c.code === countryCode);
    return {
      isValid: false,
      message: `Invalid phone number format for ${countryInfo?.name || "this country"}`,
    };
  }

  return { isValid: true, message: "" };
};

export const SignupSchema = z
  .object({
    firstName: z.string().trim().min(1, "First name is required"),
    lastName: z.string().trim().min(1, "Last name is required"),
    email: z.string().email("Please enter a valid email"),
    countryCode: z.string().nonempty(),
    phoneNo: z.string().optional(),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
    agreeToTerms: z.boolean().refine((val) => val === true, {
      message: "You must agree to the terms",
    }),
  })
  .superRefine((data, ctx) => {
    // Password match check
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Passwords don't match",
        path: ["confirmPassword"],
      });
    }

    // Phone number check — only if provided
    if (data.phoneNo?.trim()) {
      const validation = validatePhoneForCountry(
        data.phoneNo,
        data.countryCode
      );
      if (!validation.isValid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: validation.message,
          path: ["phoneNo"],
        });
      }
    }
  });

export type SignupForm = z.infer<typeof SignupSchema>;
