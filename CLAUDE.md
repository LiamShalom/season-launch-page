# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Email capture**: Resend (or Loops)
- **Components**: shadcn/ui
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
  layout.tsx          # root layout: fonts, OG meta tags
  page.tsx            # landing page (composes all sections)
  /api/waitlist
    route.ts          # POST handler → email service

/components
  Hero.tsx            # above-the-fold, headline + CTA
  Features.tsx        # app value props
  Waitlist.tsx        # email capture form (calls /api/waitlist)

/lib
  email.ts            # Resend/Loops client + send helper
```

## Key Patterns

- All sections are server components by default; mark `"use client"` only for interactive/animated components
- Framer Motion variants live in the component file, not a shared config
- Email API route validates input and returns `{ success: boolean }` — Waitlist component handles UI state
- shadcn/ui components go directly in `/components`, not a separate `/ui` subfolder unless the project grows
