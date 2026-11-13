import { z } from "zod";

export const fleetRegistrationSchema = z.object({
  buisnessName: z.string().min(1, "Business name is required"),
  state: z.string().min(1, "State is required"),
  city: z.string().min(1, "City is required"),
  numberOfbuisnessYear: z.string().min(1, "Business years required"),
  numberOFvehicles: z.string().refine((val) => parseInt(val) >= 5, {
    message: "Number of vehicles must be at least 5",
  }),
  moreLocation: z.boolean().default(false),
  centralLocation: z.boolean().default(false),
  fleetProgram: z.enum(["Fleet Sales Specialist", "Store", "Website", "Other"]),
  preferredLocation: z.boolean().default(false),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  title: z.string().min(1, "Job title is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  additionalServices: z.array(z.string()).optional(),
  AdditionalComments: z.string().optional(),
});
