# AGENTS.md — Jirvo working rules

Read this file first, then `docs/MASTER_PROMPT.md`, `docs/PROJECT_TRACKER.md`,
`docs/backlog.json` and the latest entry in `docs/SESSION_LOG.md`.

## Stack (non-negotiable)

- Mobile client: React Native + Expo (TypeScript, Expo Router) in `apps/mobile`.
- API: Express + Node.js (TypeScript) in `apps/api`.
- Data, auth, storage: Supabase (PostgreSQL + Row Level Security, Supabase Auth,
  Supabase Storage). SQL migrations live in `supabase/migrations`.
- Shared types and validation (Zod) in `packages/shared`.
- npm workspaces with one committed root lockfile.

Do not introduce MongoDB, Firebase or a different UI framework.

## Design

Purple-and-white visual language. Use only the tokens in `design/tokens.json`
(mirrored as `apps/mobile/src/theme`). Do not hard-code colours in screens.

## Workflow for every change

Each commit is one small, complete, working change:

1. Implement the change.
2. Verify it: typecheck, lint and tests that exist for the touched workspace.
3. Update `docs/backlog.json` (task status) and `docs/PROJECT_TRACKER.md`.
4. Commit with a clear English message (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).
5. Push to `origin main`.
6. Confirm the remote SHA equals the local `HEAD` (`git ls-remote origin main`).

At the end of a session append an entry to `docs/SESSION_LOG.md`.

## Commit identity

Author and committer: `Macneyste <165317100+Macneyste@users.noreply.github.com>`.
Never add AI or bot `Co-authored-by` trailers. Never create empty or padding
commits. The whole project is planned at roughly 200 commits; let that number
come from real work.

## Language

Code, identifiers, commit messages and technical docs are English.
User-facing app copy is Somali-first, with English translations kept alongside.
Progress reports to the owner are written in Somali.

## Secrets

Never commit `.env` files, Supabase service-role keys or access tokens.
Only `.env.example` files with placeholder values are committed.
