import { z } from "zod";

const createFleetVehicleZodSchema = z.object({
  body: z.object({
    year: z.string({
      required_error: "Year is required",
    }),
    make: z.string({
      required_error: "Make is required",
    }),
    model: z.string({
      required_error: "Model is required",
    }),
    vin: z
      .string({
        required_error: "VIN is required",
      })
      .min(11, "VIN must be at least 11 characters"),
    licensePlate: z.string({
      required_error: "License plate is required",
    }),
    frontTireSize: z.string({
      required_error: "Front tire size is required",
    }),
    rearTireSize: z.string({
      required_error: "Rear tire size is required",
    }),
    tireBrandPreference: z.string().optional(),
    note: z.string().optional(),
  }),
});

const updateFleetVehicleZodSchema = z.object({
  body: z.object({
    year: z.string().optional(),
    make: z.string().optional(),
    model: z.string().optional(),
    vin: z.string().optional(),
    licensePlate: z.string().optional(),
    frontTireSize: z.string().optional(),
    rearTireSize: z.string().optional(),
    tireBrandPreference: z.string().optional(),
    note: z.string().optional(),
  }),
});

export const FleetVehicleValidation = {
  createFleetVehicleZodSchema,
  updateFleetVehicleZodSchema,
};
