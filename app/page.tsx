import { StructuredData } from "@/components/structured-data"
import type { Metadata } from "next"
import { StitchPage } from "@/components/stitch-home"
import design from "@/lib/stitch-home.json"
import "./stitch-home-overrides.css"

export const metadata: Metadata = {
  title: "AS Scale — AI Agents & Workflow Automation",
}

export default function HomePage() {
  return <><StructuredData data={{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://asscale.com/#organization",name:"AS Scale",url:"https://asscale.com"},{"@type":"WebSite","@id":"https://asscale.com/#website",url:"https://asscale.com",name:"AS Scale"},{"@type":"WebPage","@id":"https://asscale.com/#webpage",url:"https://asscale.com",name:"AS Scale — AI Automation","isPartOf":{"@id":"https://asscale.com/#website"}}]}} /><StitchPage page="home" design={design}/></>
}
