import { z } from "zod"

export const contactFormSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(160),
  lastName: z.string().trim().min(1, "Last name is required").max(160),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address").max(254),
  phone: z.string().trim().max(50).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Message is required").max(5000),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>

export const contactChallenges = [
  "Autonomous Voice AI & Inbound",
  "Multi-Agent LangGraph Routing",
  "EHR / PIMS Autonomous Sync",
  "Complex Workflow Automation",
  "Full-Stack Custom AI Engine / Sovereign Infrastructure",
  "Other / Custom Architecture Requirements",
] as const

export const contactAuditSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(160),
  organization: z.string().trim().max(200).optional(),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address").max(254),
  phone: z.string().trim().min(1, "Phone number is required").max(50),
  challenges: z.array(z.enum(contactChallenges)).min(1, "Select at least one architectural challenge").max(6),
  scope: z.string().trim().max(120).optional(),
}).superRefine((values,ctx)=>{
  if(values.challenges.includes(contactChallenges[5])&&!values.scope){
    ctx.addIssue({code:z.ZodIssueCode.custom,path:["scope"],message:"Describe your custom requirements"})
  }
})
