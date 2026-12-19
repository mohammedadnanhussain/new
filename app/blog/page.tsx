import { StructuredData } from "@/components/structured-data"
import { StitchPage } from "@/components/stitch-home"
import design from "@/lib/stitch-blog.json"
import "../stitch-home-overrides.css"
export const metadata={title:"Blog & Technical Insights | AS Scale",description:"Explore AS Scale insights on voice AI, connected workflows, and business automation.",alternates:{canonical:"/blog"}}
export default function BlogPage(){
 const base="https://asscale.com"
 const jsonLd={"@context":"https://schema.org","@graph":[
  {"@type":"Organization","@id":base+"/#organization",name:"AS Scale",url:base},
  {"@type":"WebSite","@id":base+"/#website",name:"AS Scale",url:base,publisher:{"@id":base+"/#organization"}},
  {"@type":"CollectionPage","@id":base+"/blog#webpage",name:"AS Scale Blog",url:base+"/blog",isPartOf:{"@id":base+"/#website"}},
  {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:base},{"@type":"ListItem",position:2,name:"Blog",item:base+"/blog"}]},
 ]}
 return <><StructuredData data={jsonLd} /><StitchPage page="blog" design={design}/></>
}
