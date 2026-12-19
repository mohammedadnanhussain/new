"use client"
import { useEffect, useRef } from "react"

export function StitchBlogControls() {
 const marker=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  const root=marker.current?.closest(".stitch-page")
  if(!root)return
  for(const scope of root.querySelectorAll<HTMLElement>(".stitch-desktop,.stitch-mobile")){
   const status=document.createElement("p")
   status.className="blog-search-status"
   status.setAttribute("role","status")
   status.setAttribute("aria-live","polite")
   scope.querySelector("[data-blog-search]")?.parentElement?.append(status)
  }
  function filter(scope:Element,query:string){
   let count=0
   scope.querySelectorAll<HTMLElement>("[data-blog-card]").forEach(card=>{
    const match=card.textContent?.toLowerCase().includes(query.toLowerCase())??false
    card.hidden=!match
    if(match)count++
   })
   const status=scope.querySelector(".blog-search-status")
   if(status)status.textContent=query?(count?count+" matching articles":"No matching articles. Try another search."):""
  }
  function input(event:Event){
   const search=event.target
   if(!(search instanceof HTMLInputElement)||!search.hasAttribute("data-blog-search"))return
   const scope=search.closest(".stitch-desktop,.stitch-mobile")
   if(scope)filter(scope,search.value)
  }
  function click(event:Event){
   const target=(event.target as Element).closest<HTMLElement>("a,button")
   if(!target)return
   if(target.hasAttribute("data-blog-reset")){
    const scope=target.closest(".stitch-desktop,.stitch-mobile")
    const search=scope?.querySelector<HTMLInputElement>("[data-blog-search]")
    if(search&&scope){search.value="";filter(scope,"");search.focus()}
   }
   if(target.hasAttribute("data-blog-subscribe")){
    const group=target.closest("[data-blog-newsletter]")
    const email=group?.querySelector<HTMLInputElement>('input[type="email"]')
    if(!email?.reportValidity())return
    const status=group?.querySelector(".blog-newsletter-status")
    if(status)status.textContent="Newsletter signup is not connected yet. Your email has not been submitted."
   }
  }
  function shortcut(event:KeyboardEvent){
   if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){
    event.preventDefault()
    root?.querySelector<HTMLInputElement>(innerWidth<768?".stitch-mobile [data-blog-search]":".stitch-desktop [data-blog-search]")?.focus()
   }
  }
  root.addEventListener("input",input);root.addEventListener("click",click);document.addEventListener("keydown",shortcut)
  return ()=>{root.removeEventListener("input",input);root.removeEventListener("click",click);document.removeEventListener("keydown",shortcut);root.querySelectorAll(".blog-search-status").forEach(e=>e.remove())}
 },[])
 return <div hidden ref={marker}/>
}
