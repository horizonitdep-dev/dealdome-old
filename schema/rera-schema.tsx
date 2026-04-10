import { z } from "zod";

export type UserType = "RERA_LANDLORD" | "RERA_AGENT";

export const formSchema = z.discriminatedUnion("userType", [
  z.object({
    userType: z.literal("RERA_LANDLORD"),
    reraName: z.string().min(1, "Landlord name is required"),
    reraTitleDeedNumber: z.string().min(1, "Title deed number is required"),
    propertyStatus: z.enum(["incomplete", "complete"], {
      required_error: "Property status is required",
    }),
    submitted: z.boolean().optional(),
  }),
  z.object({
    userType: z.literal("RERA_AGENT"),
    reraBrokerIdNumber: z.string().min(1, "Broker ID is required"),
    reraCompanyListerNumber: z.string().min(1, "License number is required"),
    reraAgencyNumber: z.string().min(1, "Agency name is required"),
    reraPermitNumber: z.string().min(1, "Permit number is required"),
    submitted: z.boolean().optional(),
  }),
]);

export type ReraFormData = z.infer<typeof formSchema>;
