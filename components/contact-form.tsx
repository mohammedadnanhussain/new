"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Send, Loader2 } from "lucide-react"
import { contactFormSchema, type ContactFormValues } from "@/lib/validations/contact"

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactFormSchema) })

  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [serverMessage, setServerMessage] = useState<string | null>(null)

  const onSubmit = handleSubmit(async (values) => {
    setStatus("idle")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const json = await res.json()
      if (!res.ok || !json.success) {
        setStatus("error")
        setServerMessage(json.message ?? "Something went wrong. Please try again.")
        return
      }
      setStatus("success")
      reset()
    } catch {
      setStatus("error")
      setServerMessage("Network error. Please try again.")
    }
  })

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      {/* Grid Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* First Name */}
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-slate-300 mb-2">
            First Name <span className="text-white/60">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            placeholder="John"
            autoComplete="given-name"
            {...register("firstName")}
            className="w-full px-4 py-3.5 rounded-xl text-base text-white placeholder-slate-500 outline-none transition-all duration-200 border border-white/10 focus:border-white/50 focus:ring-2 focus:ring-white/20"
            style={{
              backgroundColor: "#16181D",
            }}
          />
          {errors.firstName && (
            <p className="mt-1.5 text-xs text-red-400">{errors.firstName.message}</p>
          )}
        </div>

        {/* Last Name */}
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-slate-300 mb-2">
            Last Name <span className="text-white/60">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            placeholder="Doe"
            autoComplete="family-name"
            {...register("lastName")}
            className="w-full px-4 py-3.5 rounded-xl text-base text-white placeholder-slate-500 outline-none transition-all duration-200 border border-white/10 focus:border-white/50 focus:ring-2 focus:ring-white/20"
            style={{
              backgroundColor: "#16181D",
            }}
          />
          {errors.lastName && (
            <p className="mt-1.5 text-xs text-red-400">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
            Email Address <span className="text-white/60">*</span>
          </label>
          <input
            type="email"
            id="email"
            placeholder="john@example.com"
            autoComplete="email"
            inputMode="email"
            {...register("email")}
            className="w-full px-4 py-3.5 rounded-xl text-base text-white placeholder-slate-500 outline-none transition-all duration-200 border border-white/10 focus:border-white/50 focus:ring-2 focus:ring-white/20"
            style={{
              backgroundColor: "#16181D",
            }}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            placeholder="+1 (555) 000-0000"
            autoComplete="tel"
            inputMode="tel"
            {...register("phone")}
            className="w-full px-4 py-3.5 rounded-xl text-base text-white placeholder-slate-500 outline-none transition-all duration-200 border border-white/10 focus:border-white/50 focus:ring-2 focus:ring-white/20"
            style={{
              backgroundColor: "#16181D",
            }}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-400">{errors.phone.message}</p>
          )}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
          Message <span className="text-white/60">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us about your business goals and automation requirements..."
          {...register("message")}
          className="w-full px-4 py-3.5 rounded-xl text-base text-white placeholder-slate-500 outline-none transition-all duration-200 border border-white/10 focus:border-white/50 focus:ring-2 focus:ring-white/20 resize-none"
          style={{
            backgroundColor: "#16181D",
          }}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-400">{errors.message.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <div className="pt-2 space-y-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 px-8 rounded-xl font-semibold text-black bg-white hover:bg-slate-200 active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-white/10 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              Sending... <Loader2 className="w-4 h-4 animate-spin" />
            </>
          ) : (
            <>
              Submit Form <Send className="w-4 h-4" />
            </>
          )}
        </button>

        {status === "success" && (
          <p className="text-sm text-center text-emerald-400">
            Thanks — your message has been sent. We'll get back to you within 24 hours.
          </p>
        )}
        {status === "error" && (
          <p className="text-sm text-center text-red-400">{serverMessage}</p>
        )}
      </div>
    </form>
  )
}
