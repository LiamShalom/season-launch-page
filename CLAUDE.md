# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (CSS-based config in `globals.css`, no `tailwind.config.js`)
- **Animations**: Framer Motion v12
- **Fonts**: Newsreader (serif/italic headlines) + Plus Jakarta Sans (body) via `next/font/google`
- **Icons**: Material Symbols Outlined (loaded via `<link>` in layout)
- **Color system**: Material Design 3 tokens (forest green primary palette, warm beige backgrounds)
- **Email capture**: Resend
- **Deploy**: Vercel

## Commands

```bash
npm run dev       # local dev server (http://localhost:3000)
npm run build     # production build
npm run lint      # ESLint
vercel --prod     # deploy to production
```

## Architecture

Flat structure — single-page marketing site with one API route.

```
/app
  layout.tsx          # root layout: Newsreader + Plus Jakarta Sans fonts, Material Symbols link, metadata
  page.tsx            # landing page (composes all sections)
  globals.css         # Tailwind v4 @theme block with all M3 color tokens + font vars
  /api/waitlist
    route.ts          # POST handler → Resend email service

/components
  Navbar.tsx          # fixed top nav, backdrop blur, gradient CTA button
  Hero.tsx            # above-the-fold: 12-col grid, editorial headline, image cards, inline email form
  Comparison.tsx      # "Why Season?" two-column comparison with Material Symbols icons
  Features.tsx        # bento grid: Digital Heirloom / The Journal / Smart Scraping
  Waitlist.tsx        # final CTA section with rounded card, pill-shaped form
  Footer.tsx          # 4-column footer with rounded top
  /ui
    button.tsx        # Base UI button with CVA variants
    input.tsx         # Base UI input
    label.tsx         # form label

/lib
  email.ts            # Resend client + addToWaitlist helper
```

## Key Patterns

- All sections are server components by default; mark `"use client"` only for interactive/animated components
- Framer Motion variants live in the component file, not a shared config; use `useInView` for scroll-triggered entrance animations
- Email API route validates input with Zod and returns `{ success: boolean }` — form components handle UI state
- Color tokens follow M3 naming: `primary`, `on-primary`, `surface-container-low`, etc. — all defined as `--color-*` vars in `globals.css @theme`
- Headlines use `font-headline italic` (Newsreader); add `not-italic` for non-italic uses of the same font
- Body text uses `font-body not-italic` to override the global italic heading rule
- Material Symbols: use `<span className="material-symbols-outlined">icon_name</span>`
- `components/ui/` is for Base UI primitives only; feature components go directly in `components/`
