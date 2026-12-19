// wa.me expects the number in international format: digits only, no "+"
export const WHATSAPP_NUMBER = "919581602075"
export const WHATSAPP_DISPLAY = "+91 95816 02075"
export const WHATSAPP_MESSAGE = "Hi AS Scale, I'd like to know more about your AI automation services."
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
