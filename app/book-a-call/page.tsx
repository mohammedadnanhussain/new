import { StitchPage } from "@/components/stitch-home"
import design from "@/lib/stitch-booking.json"
import "../stitch-home-overrides.css"

export const metadata = {
  title: "Book a Free Architecture Call | AS Scale",
  description: "Book a free 15-minute call with AS Scale founder Mohammed Adnan Hussain to discuss your automation goals and system architecture.",
  alternates: { canonical: "/book-a-call" },
}

export default function BookingPage() {
  return <StitchPage page="booking" design={design} />
}
