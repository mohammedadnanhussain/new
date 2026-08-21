# AS Scale - Project Overview for AI Agents

## Introduction
You are working on **AS Scale**, an AI Automation Agency website founded by Mohammed Adnan Hussain. The agency specializes in building Websites, AI Agents, Voice Agents, Workflow Automation, and Custom Software to help businesses scale.

## Technology Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript & React 19
- **Styling:** Tailwind CSS (v4) with PostCSS
- **Animations:** Framer Motion, Tailwind Animate, and custom WebGL/Three.js effects (via `ogl` and `three`)
- **UI Components:** Radix UI primitives
- **Analytics:** Vercel Speed Insights & Analytics

## Architecture & Routing
The application uses the **Next.js App Router** (`/app`).
Current active routes:
- `/` - Home Page
- `/services` - Services Page
- `/contact-us` - Contact Form / Booking
- `/blog` - Blog Section

**Important Routing Context:**
- The `/about-us` page and its associated components (`components/about/*`) were **completely deleted**. Do not link to `/about-us` or attempt to import from `components/about/` unless instructed to build a new one from scratch.

## Design System & Theming
- **Mode:** Dark mode only. The `<html>` tag enforces `className="dark"`.
- **Backgrounds:** Primarily dark (`bg-black` or deep charcoal/navy gradients like `#0A0E14` to `#101826`). The global layout implements a continuous background animation using an `<Aurora />` component with cool gray/slate color stops (`#475569`, `#64748b`).
- **Accent Color:** The primary accent color is **Cyan** (`#22d3ee` / `cyan-400` / RGB: `34, 211, 238`). *(Note: It was previously electric blue `#3B82F6` but was globally refactored to cyan).*
- **Secondary Accent:** Gold (`#D4AF37`) is occasionally used for small highlights or stat numbers.
- **Typography:** 
  - Base: Sans-serif (Inter/Space Grotesk system fonts).
  - Accents: `Dancing_Script` and `Caveat` (imported via `next/font/google` and available as CSS variables `--font-dancing-script` and `--font-caveat`).
  - Text colors: White for headings, `gray-400` or `#A1A6B2` for body copy.
- **Components:** High usage of "glassmorphism" (translucent backgrounds with blur), rounded corners (e.g., `rounded-2xl`, `rounded-full` for pills), and subtle glowing borders (`border-white/10`).

## Key Development Rules & Guidelines
1. **Responsiveness:** Always design mobile-first using Tailwind's `sm:`, `md:`, `lg:` prefixes. Ensure touch targets on mobile are at least 44px.
2. **Component Isolation:** Build sections as distinct, isolated components inside the `components/` directory. Avoid monolithic page files and mapping over arrays of sections (this caused duplicate rendering bugs in the past).
3. **Animations:** Use `framer-motion` with `whileInView={{ once: true }}` for scroll-reveal animations to prevent annoying remounts on scroll up/down.
4. **Icons:** Use `lucide-react` for iconography.
5. **Images:** Always use `next/image` with proper alt text. Ensure images are fluid (`max-w-full`, `height-auto`, `object-cover`).

## Known Global Components
- `GlassmorphismNav`: The sticky, blurred top navigation bar.
- `Footer`: Standard website footer.
- `PageTransition` / `NavigationTransition`: Wrappers in `RootLayout` handling smooth routing transitions.

---
*End of AS Scale Project Overview. Use this context to maintain consistency when writing new code, components, or pages.*
