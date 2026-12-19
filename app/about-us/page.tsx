import { StructuredData } from "@/components/structured-data"
import { StitchPage } from "@/components/stitch-home"
import design from "@/lib/stitch-about.json"
import "../stitch-home-overrides.css"

export const metadata = {
  title: "About Us | AS Scale",
  description: "Meet Mohammed Adnan Hussain, founder of AS Scale. AI voice agents, workflow automation, and custom systems built in Hyderabad for businesses everywhere.",
  alternates: {canonical: "/about-us"},
}

export default function AboutPage() {
  const base = "https://asscale.com"
  const jsonLd = {"@context":"https://schema.org","@graph":[
    {"@type":"Organization","@id":base+"/#organization",name:"AS Scale",url:base},
    {"@type":"WebSite","@id":base+"/#website",name:"AS Scale",url:base,publisher:{"@id":base+"/#organization"}},
    {"@type":"AboutPage","@id":base+"/about-us#webpage",url:base+"/about-us",name:"About AS Scale",isPartOf:{"@id":base+"/#website"},about:{"@id":base+"/#organization"}},
    {"@type":"Person","@id":base+"/#founder",name:"Mohammed Adnan Hussain",jobTitle:"Founder",worksFor:{"@id":base+"/#organization"}},
    {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:base},{"@type":"ListItem",position:2,name:"About Us",item:base+"/about-us"}]},
  ]}
  return <><StructuredData data={jsonLd} /><StitchPage page="about" design={design}/></>
}
