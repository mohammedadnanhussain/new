import { StructuredData } from "@/components/structured-data"
import { notFound } from "next/navigation"
import Link from "next/link"
import { articles } from "@/lib/articles"
import { DocumentLayout } from "@/components/document-layout"
import { ArticleBookingInvitation } from "@/components/article-booking-invitation"
export function generateStaticParams() {return articles.filter(a=>a.sections.length).map(a=>({slug:a.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params; const article=articles.find(a=>a.slug===slug)
 return {title:article ? article.title+" | AS Scale" : "Article not found",description:article?.excerpt,alternates:{canonical:`/blog/${slug}`}}
}
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params; const article=articles.find(a=>a.slug===slug && a.sections.length)
 if(!article) notFound()
 const articleUrl = `https://asscale.com/blog/${article.slug}`
 const schema = {
  "@context": "https://schema.org",
  "@graph": [
   {"@type": "Article", "@id": articleUrl + "#webpage", url: articleUrl, headline: article.title, description: article.excerpt, publisher: {"@type": "Organization", name: "AS Scale", url: "https://asscale.com"}},
   {"@type": "BreadcrumbList", itemListElement: [
    {"@type": "ListItem", position: 1, name: "Home", item: "https://asscale.com"},
    {"@type": "ListItem", position: 2, name: "Blog", item: "https://asscale.com/blog"},
    {"@type": "ListItem", position: 3, name: article.title, item: articleUrl},
   ]},
  ],
 }
 return (
  <DocumentLayout>
   <StructuredData data={schema} />
   <Link href="/blog">&larr; All insights</Link>
   <article>
    <p>{article.category} &middot; {article.minutes}</p>
    <h1>{article.title}</h1>
    <p>{article.excerpt}</p>
    {article.sections.map(section => (
     <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>
    ))}
   </article>
   <Link href="/book-a-call">Discuss your workflow &rarr;</Link>
   <ArticleBookingInvitation />
  </DocumentLayout>
 )
}
