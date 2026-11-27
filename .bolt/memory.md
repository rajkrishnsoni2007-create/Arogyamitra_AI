# Project memory

## Product intent & audience

- AarogyaMitra: AI-powered health/wellness assistant app (Gemini API integration).
- Likely targeted at Indian users (name implies "health friend" in Hindi/Sanskrit).

## Brand personality & voice

- Health-tech: trustworthy, clean, professional, accessible.

## Visual design & UX direction

- Next.js App Router project with Tailwind CSS, shadcn/ui components, Lucide icons.
- React hooks available; client components need `"use client"` directive.

## Decisions, constraints & rationale

- Source archive created as `aarogyamitra-source.tar.gz` (tar.gz used instead of zip because `zip` unavailable).
- Archive excludes `node_modules` and build artifacts; contains ~92 files, 121 KB.
- Gemini API route included in project (likely `/api` or `app/api`).

## Open questions & assumptions

- Full feature set and routes of the app not yet documented.
- Specific pages/components beyond API route not confirmed.
- Design tokens (colors, typography) not yet inferred — need UI work to surface.