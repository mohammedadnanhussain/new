"use client"

import { memo, useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { MobileMenuControls } from "@/components/mobile-menu-controls"
import { startStitchAmbient } from "@/lib/stitch-ambient"
const StitchBlogControls = dynamic(() => import("@/components/stitch-blog-controls").then(module => module.StitchBlogControls))
const StitchContactControls = dynamic(() => import("@/components/stitch-contact-controls").then(module => module.StitchContactControls))
const StitchBookingControls = dynamic(() => import("@/components/stitch-booking-controls").then(module => module.StitchBookingControls))

type DesignProps = {page: "home" | "about" | "services" | "blog" | "contact" | "booking"; design: {desktop:string; mobile:string}}
const StaticDesign = memo(function StaticDesign({page,design}: DesignProps) {
 return <><div id={`stitch-${page}-desktop`} className="stitch-desktop" dangerouslySetInnerHTML={{__html:design.desktop}}/><div id={`stitch-${page}-mobile`} className="stitch-mobile" dangerouslySetInnerHTML={{__html:design.mobile}}/></>
})
export function StitchPage({page,design}: DesignProps) {
 const root = useRef<HTMLDivElement>(null)
 const returnFocus = useRef<HTMLElement | null>(null)
 const [roiOpen, setRoiOpen] = useState(false)
 const [hours,setHours] = useState(10)
 const [rate,setRate] = useState(20)
 useEffect(()=>{
  const breakpoint=matchMedia("(max-width: 767px)")
  let stop=()=>{}
  function start(){
   stop()
   const target=root.current?.querySelector<HTMLElement>(`#stitch-${page}-${breakpoint.matches?"mobile":"desktop"}`)
   if(target)stop=startStitchAmbient(target,breakpoint.matches)
  }
  start();breakpoint.addEventListener("change",start)
  return ()=>{stop();breakpoint.removeEventListener("change",start)}
 },[page])
 useEffect(() => {
  const el=root.current
  if(!el) return
  function onClick(event:MouseEvent) {
   const target=(event.target as Element).closest<HTMLElement>("button,a,#mobile-nav-backdrop")
   if(!target) return
   if(target.matches(".faq-toggle")) {
    const scope=target.closest(".stitch-desktop,.stitch-mobile")
    const answer=target.nextElementSibling
    const expand=target.getAttribute("aria-expanded")!=="true"
    scope?.querySelectorAll(".faq-toggle").forEach(button=>{
     button.setAttribute("aria-expanded","false")
     button.nextElementSibling?.classList.add("hidden")
     const icon=button.querySelector<HTMLElement>(".material-symbols-outlined")
     if(icon)icon.style.transform="rotate(0deg)"
    })
    target.setAttribute("aria-expanded",String(expand))
    answer?.classList.toggle("hidden",!expand)
    const icon=target.querySelector<HTMLElement>(".material-symbols-outlined")
    if(icon)icon.style.transform=expand?"rotate(180deg)":"rotate(0deg)"
   }
   if(target.id==="tab-voice" || target.id==="tab-swarm") {
    const voice=target.id==="tab-voice"
    for(const name of ["voice","swarm"]) {
     const active=(name==="voice")===voice
     const view=el?.querySelector("#view-"+name)
     view?.classList.toggle("hidden",!active);view?.classList.toggle("flex",active)
     const tab=el?.querySelector("#tab-"+name)
     for(const cls of ["bg-surface-container-lowest","text-primary","font-semibold","shadow-sm"])tab?.classList.toggle(cls,active)
     tab?.setAttribute("aria-pressed",String(active))
    }
   }
   if(target.getAttribute("href")==="#automation-roi") {
    event.preventDefault();returnFocus.current=target;setRoiOpen(true)
   }
  }
  function onToggle(event:Event) {
   const detail=event.target
   if(detail instanceof HTMLDetailsElement && detail.open) {
    detail.closest(".stitch-desktop,.stitch-mobile")?.querySelectorAll("details[open]").forEach(other=>{if(other!==detail)other.removeAttribute("open")})
   }
  }
  function scrollToService(){
   if(page!=="services")return
   const anchor=location.hash.slice(1)
   if(["voice-agents","industry-solutions","custom-systems"].includes(anchor))el?.querySelector(`#services-${innerWidth<768?"mobile":"desktop"}-${anchor}`)?.scrollIntoView()
  }
  scrollToService()
  window.addEventListener("hashchange",scrollToService)
  el.addEventListener("toggle",onToggle,true)
  el.addEventListener("click",onClick)
  // Connect the exported desktop demo CTA to its cockpit.
  const cockpit=[...el.querySelectorAll("#stitch-home-desktop span")].find(h=>h.textContent?.trim()==="Real-Time Swarm Orchestrator")
  cockpit?.parentElement?.parentElement?.parentElement?.setAttribute("id","desktop-cockpit")
  return ()=>{el.removeEventListener("click",onClick);el.removeEventListener("toggle",onToggle,true);window.removeEventListener("hashchange",scrollToService);document.body.style.overflow=""}
 },[page])
 useEffect(()=>{
  if(!roiOpen)return
  const previousOverflow=document.body.style.overflow
  document.body.style.overflow="hidden"
  const panel=document.querySelector<HTMLElement>(".stitch-dialog")
  panel?.focus()
  function onKey(e:KeyboardEvent) {
   if(e.key==="Escape")setRoiOpen(false)
   if(e.key==="Tab" && panel) {
    const focusable=[...panel.querySelectorAll<HTMLElement>("button,a[href],input")]
    const first=focusable[0],last=focusable[focusable.length-1]
    if(e.shiftKey && (document.activeElement===first || document.activeElement===panel)){e.preventDefault();last?.focus()}
    else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first?.focus()}
   }
  }
  document.addEventListener("keydown",onKey)
  return ()=>{document.body.style.overflow=previousOverflow;document.removeEventListener("keydown",onKey);returnFocus.current?.focus()}
 },[roiOpen])
 return <div className="stitch-page" ref={root}>
  <link rel="stylesheet" href={`/stitch-${page}.css`}/>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"/>
  <MobileMenuControls/>
  <StaticDesign page={page} design={design}/>
  {page==="blog" && <StitchBlogControls/>}
  {page==="contact" && <StitchContactControls/>}
  {page==="booking" && <StitchBookingControls/>}
  {roiOpen && <div className="stitch-dialog-backdrop" onClick={event => {
    if (event.target === event.currentTarget) setRoiOpen(false)
  }}>
    <div className="stitch-dialog" role="dialog" aria-modal="true" aria-labelledby="stitch-dialog-title" tabIndex={-1}>
      <button className="stitch-dialog-close" aria-label="Close calculator" onClick={() => setRoiOpen(false)}>&times;</button>
      <span>AS SCALE / PLANNING TOOL</span>
      <h2 id="stitch-dialog-title">Estimate your automation opportunity</h2>
      <p>Estimate the value of time spent on a repetitive task. Actual savings depend on your workflow.</p>
      <label>Hours spent per week<input type="number" min="0" max="168" value={hours} onChange={e => setHours(Math.max(0, Math.min(168, Number(e.target.value))))}/></label>
      <label>Hourly cost in your currency<input type="number" min="0" value={rate} onChange={e => setRate(Math.max(0, Number(e.target.value)))}/></label>
      <div className="roi-result" aria-live="polite"><strong>{(hours * rate * 52).toLocaleString(undefined, {maximumFractionDigits: 0})}</strong><span>Estimated annual value of that time, before automation costs</span></div>
      <a href="/book-a-call">Discuss your workflow &rarr;</a>
    </div>
  </div>}
 </div>
}
