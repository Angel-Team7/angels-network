# Angels Network — Volunteer Platform · Build Plan

A social-style volunteer network for Community Angels: gather **local** volunteers + people who want to **come into the Baixo Alentejo** to join the project. Easy signup, opportunity "job board," messaging, scheduling, vetting, recognition, relocation hub.

## Stack (model of excellence, from the root)
- **Expo (React Native + Expo Router) + TypeScript** → one codebase → **iOS · Android · Web**.
- **Supabase** (Postgres + Auth + Realtime + Storage), **EU region** (GDPR — vulnerable-elder context).
- **Themeable design tokens** (neutral now; drop in Community Angels green/gold later).
- **i18n**: PT (primary) + EN (incoming volunteers).
- Maps (opportunity locations), Expo push notifications, expo-image, expo-secure-store.
- State/data: TanStack Query + Supabase client; forms: react-hook-form + zod.

## Architecture
- `app/` — Expo Router routes: `(auth)` onboarding/signup · `(tabs)` Discover/Opportunities, Messages, Profile · `opportunity/[id]` · `admin/` · `relocation/`.
- `components/` — design-system primitives (Button, Card, Tag, Avatar, Field, Screen…).
- `theme/` — tokens (color, type, spacing, radius) + ThemeProvider (the brandable layer).
- `lib/` — supabase client, auth, queries, i18n, types.
- `supabase/` — `schema.sql` + migrations + RLS policies + seed.

## Auto-loop build phases
1. ✅ **Foundation** — scaffold, theme tokens + provider, supabase client, i18n, navigation skeleton, schema.sql, mock-data mode so it runs instantly.
2. ⏳ **Onboarding + Auth** — social-style signup (OAuth + magic link), light profile (skills, interests, causes, availability, photo, local-or-relocating).
3. ⏳ **Opportunity board** — discovery feed + filters (cause/location/skill/time) + map view + cards + detail + one-tap apply/RSVP.
4. ⏳ **Messaging + Scheduling + Hours** — chat with coordinators, shifts/calendar, hours & impact logging.
5. ⏳ **Vetting + Recognition** — background-check (registo criminal) flow + badges/milestones/impact.
6. ⏳ **Relocation hub + Admin** — "come to the region" track (what to expect, housing, steps) + coordinator dashboard (post/approve/schedule/report).
7. ⏳ **Polish + run** — empty/loading/error states, accessibility, responsive web, run on web + screenshots, README, seed data.

## Principles
- Free + local (no paid services); Supabase free tier or local. Runs immediately in mock mode; real backend is one `.env` away.
- GDPR/safeguarding first (consent, minimal data, vetting gate before elderly-facing roles).
- Brandable: all color/type via tokens — their green/gold drops in via one theme file.
