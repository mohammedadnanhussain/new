import { StructuredData } from "@/components/structured-data"
import { StitchPage } from "@/components/stitch-home"
import design from "@/lib/stitch-services.json"
import "../stitch-home-overrides.css"

export const metadata = {
  title: "AI Voice Agents & Automation Services | AS Scale",
  description: "AI voice agents, appointment workflows, and custom software for dental clinics, veterinary practices, grooming studios, salons, and growing service businesses.",
  alternates: {canonical: "/services"},
}

export default function ServicesPage() {
  const base="https://asscale.com"
  const jsonLd={"@context":"https://schema.org","@graph":[
    {"@type":"Organization","@id":base+"/#organization",name:"AS Scale",url:base},
    {"@type":"WebSite","@id":base+"/#website",name:"AS Scale",url:base,publisher:{"@id":base+"/#organization"}},
    {"@type":"CollectionPage","@id":base+"/services#webpage",url:base+"/services",name:"AS Scale Services",isPartOf:{"@id":base+"/#website"}},
    {"@type":"ItemList",itemListElement:["AI Voice Agents","Dental Clinic Automation","Veterinary Practice Automation","Grooming Studio Automation","Salon & Spa Automation","Custom Software & Workflows"].map((name,i)=>({"@type":"ListItem",position:i+1,item:{"@type":"Service",name,provider:{"@id":base+"/#organization"}}}))},
    {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:base},{"@type":"ListItem",position:2,name:"Services",item:base+"/services"}]},
  ]}
  return <><StructuredData data={jsonLd} /><StitchPage page="services" design={design}/></>
}
