# Jirvo — master specification

This is the build specification for **Jirvo**, a Somali-first gym and fitness
mobile app. It describes what to build, not what already exists. Always check
`docs/PROJECT_TRACKER.md` and `docs/backlog.json` for the real state.

## 1. Product outcome

Gym members can sign up, buy or renew a membership plan, check in at the gym,
follow workout programmes, log workouts and track their progress. Gym staff
can manage members, plans, classes and check-ins. One gym owner has an admin
role for the whole gym.

Pilot assumptions (to be confirmed by the owner, not invented data):

- One gym, one location, one currency (USD) for the pilot.
- Payments are recorded manually by staff first; a mobile-money integration
  (e.g. EVC Plus) is a later, separately approved milestone.
- Android first, iOS supported by Expo but not a pilot target.

## 2. Roles

| Role    | Can do |
|---------|--------|
| member  | Own profile, own membership, check-in QR, workouts, progress, class bookings |
| trainer | Members assigned to them, workout programmes, class attendance |
| staff   | Members, memberships, payments, check-ins for the gym |
| admin   | Everything above plus plans, staff accounts and gym settings |

Roles are enforced twice: by Supabase RLS policies and by Express middleware.

## 3. Architecture

```
apps/mobile   Expo (React Native, Expo Router, TanStack Query)
apps/api      Express REST API, validates the Supabase JWT on every request
packages/shared  Zod schemas + TypeScript types shared by API and mobile
supabase/migrations  SQL schema, RLS policies, seed data
design/       tokens.json — the single source of colours, spacing, type
```

- The mobile app signs in through Supabase Auth directly and sends the access
  token to the Express API as `Authorization: Bearer <token>`.
- Business writes (memberships, payments, check-ins) go through Express.
- The API uses the Supabase service role only on the server, never in the app.

## 4. Core domain

- `profiles` (id = auth user id, full_name, phone, role, avatar_url)
- `membership_plans` (name, duration_days, price_cents, active)
- `memberships` (member_id, plan_id, starts_on, ends_on, status)
- `payments` (membership_id, amount_cents, method, recorded_by, paid_at)
- `check_ins` (member_id, checked_in_at, recorded_by)
- `exercises`, `workout_programs`, `program_exercises`
- `workout_logs`, `workout_log_sets`
- `body_measurements` (member_id, weight_kg, body_fat_pct, measured_on)
- `classes`, `class_sessions`, `class_bookings`

## 5. Screens (mobile)

Onboarding, sign in / sign up, Home (membership status + today's workout),
Check-in QR, Workouts list and detail, Active workout logger, Progress charts,
Classes and booking, Profile. Staff/admin: member search, member detail,
record payment, scan check-in, plans management.

## 6. Design

Purple-and-white. Primary purple `#6C2BD9`, deep purple `#4B1A9E`, soft lavender
surfaces `#F3EEFF`, white backgrounds, dark ink text `#1A1033`. Rounded cards
(16 px radius), generous spacing, bold headings, purple gradient hero cards on
Home. All values come from `design/tokens.json`.

## 7. Quality bar

- TypeScript strict everywhere.
- API: unit + route tests (Vitest + Supertest) for every endpoint.
- Mobile: component tests for shared UI and screen logic (Jest + RN Testing Library).
- RLS policies tested against the local Supabase stack when available.
- Accessible touch targets (≥ 44 px), Somali-first copy.

## 8. Milestones

M0 Foundation · M1 Auth & profiles · M2 Memberships & payments ·
M3 Check-ins · M4 Workouts · M5 Progress · M6 Classes · M7 Staff/admin tools ·
M8 Polish, release build. Task-level detail lives in `docs/backlog.json`.
