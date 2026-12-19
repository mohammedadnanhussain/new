import { StructuredData } from "@/components/structured-data"
import { StitchPage } from "@/components/stitch-home"
import design from "@/lib/stitch-contact.json"
import "../stitch-home-overrides.css"

export const metadata = {
  title: "Contact Us | AS Scale",
  description: "Connect with Mohammed Adnan Hussain at AS Scale for AI voice agents, workflow automation, and custom system architecture.",
  alternates: { canonical: "/contact-us" },
}

export default function ContactPage() {
  const base = "https://asscale.com"
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": base + "/#organization", name: "AS Scale", url: base },
      { "@type": "ContactPage", "@id": base + "/contact-us#webpage", name: "Contact AS Scale", url: base + "/contact-us", about: { "@id": base + "/#organization" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: base },
        { "@type": "ListItem", position: 2, name: "Contact Us", item: base + "/contact-us" },
      ] },
    ],
  }
  return <><StructuredData data={jsonLd} /><StitchPage page="contact" design={design} /></>
}
