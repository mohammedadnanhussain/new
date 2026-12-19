import { z } from "zod"
import { isValidPhoneNumber } from "libphonenumber-js"
import { isTimeZone } from "@/lib/timezone"

const timeZone = z.string().trim().max(100).refine(isTimeZone, "Invalid time zone")
const date = z.string().date("Invalid date")
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Invalid month")

export const availabilityQuerySchema = z.union([
  z.object({ date, timeZone, month: z.undefined() }),
  z.object({ month, timeZone, date: z.undefined() }),
])

export const bookingContactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().max(254).email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine(value => value.startsWith("+") && isValidPhoneNumber(value), "Enter a valid number with its country code"),
})

export const bookingDetailsSchema = bookingContactSchema.extend({
  timeZone,
  startUtc: z.string().trim().datetime({ message: "Invalid slot" }),
})

export type BookingContactValues = z.infer<typeof bookingContactSchema>
