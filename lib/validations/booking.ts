import { z } from "zod"
import { isValidPhoneNumber } from "libphonenumber-js"

export const availabilityQuerySchema = z.object({
  date: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date"),
  timeZone: z.string().trim().min(1, "Timezone is required"),
})

export type AvailabilityQuery = z.infer<typeof availabilityQuerySchema>

export const bookingDetailsSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .refine((value) => isValidPhoneNumber(value), "Enter a valid phone number (include country code)"),
  timeZone: z.string().trim().min(1, "Timezone is required"),
  startUtc: z.string().trim().datetime({ message: "Invalid slot" }),
})

export type BookingDetailsValues = z.infer<typeof bookingDetailsSchema>
