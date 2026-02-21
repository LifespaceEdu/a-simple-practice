# A Simple Practice

Digital mindfulness bell for building intentional rituals. Thich Nhat Hanh-inspired.

## Stack
- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- IndexedDB via Dexie.js (local-first, Supabase later)
- No backend yet — all data in browser

## Commit Rules
- No `Co-Authored-By` tags. Board policy.
- Commit messages: short, imperative, lowercase after verb.
- Push only when Marcus says to.

## Design Principles
- Anti-gamification: no streaks, no badges, no points
- Invitational voice, not instructional ("You might try..." not "You should...")
- TNH language: arrival, presence, breathing, the bell
- Slow motion design: 600ms transitions, breathing scale animations
- Color palette defined in globals.css as CSS custom properties

## Project Structure
- `src/app/` — routes (today, build, bell, ground)
- `src/components/` — shared UI components
- `src/lib/` — types, database, business logic
- `src/hooks/` — React hooks for data access
- `src/lib/practices.ts` — single CRUD abstraction layer (swap to Supabase later)
