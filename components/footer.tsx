"use client"
import type React from "react"
import type { ComponentProps, ReactNode } from "react"
import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface FooterLink {
  title: string
  href: string
  icon?: React.ComponentType<{ className?: string }>
}

interface FooterSection {
  label: string
  links: FooterLink[]
}

const footerLinks: FooterSection[] = [
  {
    label: "Company",
    links: [
      { title: "About Us", href: "/about-us" },
      { title: "Services", href: "/services" },
      { title: "Blog", href: "/blog" },
      { title: "Contact", href: "/contact-us" },
    ],
  },
  {
    label: "Legal",
    links: [
      { title: "Privacy Policy", href: "/privacy" },
      { title: "Terms & Conditions", href: "/terms" },
    ],
  },
]

const socialLinks: FooterLink[] = [
  { title: "LinkedIn", href: "https://www.linkedin.com/in/mohammed-adnan-hussain-98312b324/", icon: LinkedinIcon },
  { title: "Instagram", href: "https://www.instagram.com/asscalehg/", icon: InstagramIcon },
  { title: "Facebook", href: "https://www.facebook.com/asscalehg/", icon: FacebookIcon },
]

// `animate={false}` renders the footer without framer-motion's opacity-0 entry
// state, so its links are visible in the server-rendered HTML. Used by the 404
// page, which must read correctly even if client JS never runs.
export function Footer({ animate = true }: { animate?: boolean } = {}) {
  return (
    <footer className="md:rounded-t-6xl relative w-full max-w-6xl mx-auto flex flex-col items-center justify-center rounded-t-4xl border-t bg-[radial-gradient(35%_128px_at_50%_0%,theme(backgroundColor.white/8%),transparent)] px-6 py-12 lg:py-16">
      <div className="bg-foreground/20 absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur" />

      <div className="grid w-full gap-8 xl:grid-cols-3 xl:gap-8">
        <AnimatedContainer animate={animate} className="space-y-4">
          <Link href="/">
            <Image src="/logo.webp" alt="AS Scale Logo" width={160} height={48} className="h-12 w-auto object-contain cursor-pointer" />
          </Link>
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.title}
                className="text-muted-foreground hover:text-foreground hover:bg-foreground/5 flex size-9 items-center justify-center rounded-full border border-foreground/10 transition-colors"
              >
                {link.icon && <link.icon className="size-4" />}
              </a>
            ))}
          </div>
          <div className="text-muted-foreground mt-8 text-sm md:mt-0 md:block hidden">
            <p>© {new Date().getFullYear()} AS Scale. All rights reserved.</p>
          </div>
        </AnimatedContainer>

        <div className="mt-10 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
          {footerLinks.map((section, index) => (
            <AnimatedContainer key={section.label} animate={animate} delay={0.1 + index * 0.1}>
              <div>
                <h3 className="text-xs">{section.label}</h3>
                <ul className="text-muted-foreground mt-4 space-y-1 text-sm">
                  {section.links.map((link) => (
                    <li key={link.title}>
                      <a
                        href={link.href}
                        className="hover:text-foreground inline-flex items-center min-h-[44px] py-1 transition-all duration-300"
                      >
                        {link.icon && <link.icon className="me-1.5 size-4" />}
                        {link.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </div>

      <div className="md:hidden mt-8 text-center space-y-2">
        <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} AS Scale. All rights reserved.</p>
        <p className="text-muted-foreground text-xs">Web Development by AS Scale</p>
      </div>

      <div className="hidden md:block mt-8 pt-6 border-t border-foreground/10 w-full">
        <p className="text-muted-foreground text-xs text-center">Web Development by AS Scale</p>
      </div>
    </footer>
  )
}

type ViewAnimationProps = {
  delay?: number
  animate?: boolean
  className?: ComponentProps<typeof motion.div>["className"]
  children: ReactNode
}

function AnimatedContainer({ className, animate = true, delay = 0.1, children }: ViewAnimationProps) {
  const shouldReduceMotion = useReducedMotion()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // The server always renders the animated markup. Branching on the media query
  // before mount would emit a different tree than the server sent and fail
  // hydration, which drops the whole boundary to client rendering.
  const reduce = mounted && shouldReduceMotion

  // Plain div: motion.div would server-render its `initial` opacity-0 and stay
  // invisible until hydration.
  if (!animate) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ filter: "blur(4px)", translateY: -8, opacity: 0 }}
      whileInView={
        reduce
          ? { filter: "blur(0px)", translateY: 0, opacity: 1, transition: { duration: 0 } }
          : { filter: "blur(0px)", translateY: 0, opacity: 1 }
      }
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
