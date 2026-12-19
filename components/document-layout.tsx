import type { ReactNode } from "react"
import chrome from "@/lib/stitch-chrome.json"
import { MobileMenuControls } from "@/components/mobile-menu-controls"
import "@/app/stitch-home-overrides.css"

export function DocumentLayout({ children, mainClassName = "document-content" }: { children: ReactNode; mainClassName?: string }) {
  return (
    <div className="stitch-page document-page">
      <link rel="stylesheet" href="/stitch-blog.css"/>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&amp;display=block"/>
      <MobileMenuControls/>
      <div className="stitch-chrome-desktop" dangerouslySetInnerHTML={{ __html: chrome.desktop.header }}/>
      <div className="stitch-chrome-mobile document-header" dangerouslySetInnerHTML={{ __html: chrome.mobile.header }}/>
      <main className={mainClassName}>{children}</main>
      <div className="stitch-chrome-desktop" dangerouslySetInnerHTML={{ __html: chrome.desktop.footer }}/>
      <div className="stitch-chrome-mobile" dangerouslySetInnerHTML={{ __html: chrome.mobile.footer }}/>
    </div>
  )
}
