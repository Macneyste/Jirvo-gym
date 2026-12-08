# Jirvo — project tracker

Source of truth for task status is `docs/backlog.json`; this page summarises it.

| Milestone | Scope | Done / Total |
|-----------|-------|--------------|
| M0 Foundation | docs, workspaces, API, shared, Expo, Supabase, CI | 4 / 7 |
| M1 Auth & profiles | | 0 / 6 |
| M2 Memberships & payments | | 0 / 6 |
| M3 Check-ins | | 0 / 4 |
| M4 Workouts | | 0 / 4 |
| M5 Progress | | 0 / 2 |
| M6 Classes | | 0 / 2 |
| M7 Staff/admin | | 0 / 2 |
| M8 Release | | 0 / 2 |

## Done

- M0-01 Project docs, rules, backlog and design tokens
- M0-02 npm workspaces root, TypeScript base config, editorconfig, LF line endings
- M0-03 Express 5 API skeleton (`apps/api`): helmet, CORS allow-list, JSON 404/400/500 errors, `/health`; 6 Vitest + Supertest tests
- M0-04 `@jirvo/shared` (Zod 4): roles + `hasRole`, profile and update-profile schemas, Somali phone validation, API error/health schemas; 5 tests

## Next (dependencies met)

- M0-05 Expo app scaffold with theme from tokens
- M0-06 Supabase config and initial migration

## Open questions for the owner

- Purple-and-white reference image is not in the repo yet; tokens follow the
  written description. Add the image under `design/reference/` to refine.
- Pilot gym name, city and currency (assumed USD).
