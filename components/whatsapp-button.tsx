import { WhatsAppIcon } from "@/components/whatsapp-icon"
import { WHATSAPP_URL } from "@/lib/whatsapp"

// Floating chat button shown on every page. The tooltip is pure CSS, so this
// stays a server component and ships no client JS.
export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-4 sm:right-6 z-50 flex items-center focus-visible:outline-none"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <span
        className="pointer-events-none mr-3 hidden sm:block whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium text-white opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
        style={{
          backgroundColor: "rgba(17,19,23,0.85)",
          borderColor: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(8px)",
        }}
      >
        Chat with us
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)] transition-transform duration-200 group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-white group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-black">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
    </a>
  )
}
