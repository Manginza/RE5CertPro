# GROK BRIEFING — RE5 Certify Pro: Supabase → Firebase migration

**Purpose:** everything another agent (Grok) needs to take over this app's
database migration. Written 2026-12-22. The detailed engineering plan lives in
[`docs/FIREBASE_MIGRATION.md`](docs/FIREBASE_MIGRATION.md) — read it too.

---

## TL;DR
RE5 Certify Pro is a FAIS regulatory-exam prep app (RE5 + RE1 question banks,
"Deeper Knowledge" topics, and a community forum). Its backend is being moved
**off Supabase and onto Firebase** (project **`re5pro`**). The code migration is
**done through Phase 4** on branch `migrate-to-firebase`; **no application file
imports Supabase anymore.** What remains is **Phase 5**: security rules, dead-code
cleanup, data import, and the production cut-over. The **live site is untouched**
and still runs on Supabase until someone deploys the branch.

---

## 1. Locations

| Thing | Value |
|---|---|
| **Local repo** | `C:\Users\Administrator\Desktop\RE5 code folder` (the real app is in `src/`; the repo root has some stray duplicate files — ignore them) |
| **GitHub (origin)** | `Manginza/RE5CertPro` — fetch + push. `origin` ALSO has a second push URL to `Zpama83/re5pro`. |
| **GitHub (zpama)** | `Zpama83/re5pro` |
| **Hosting** | **Vercel** project `re5-certify-pro` (team "lungisa-1766's projects") |
| **Live domain** | **https://www.re5-prep.co.za** (deploys from Vercel's GitHub integration) |
| **Old DB (leaving)** | Supabase project `jxjqnjixvpnbybjpbxgu` — on a DIFFERENT Supabase account than any connected tooling here |
| **New DB (target)** | Firebase project **`re5pro`** |

> The git user for pushes is `Manginza`. The migration branch is **local only —
> not yet pushed.** To publish it: `git push -u origin migrate-to-firebase`.

---

## 2. Stack & how to run

- **Vite + React 19 + TypeScript**, shadcn/ui + Tailwind, React Router (Lovable-style build).
- Node v25. The repo has **both** `bun.lock` and `package-lock.json` — use one (npm works).
- Firebase SDK: **`firebase@^13.5.1`** (installed). `@supabase/supabase-js@^2.98.0` is still in `package.json` but **no longer imported by app code** (remove in Phase 5).

```bash
npm install
npm run dev        # dev server on http://localhost:8080
npm run build      # vite build — must pass
npx tsc --noEmit   # full type-check — must be 0 errors
```

Verify in the browser: landing/community/deeper-knowledge pages render; console
has no Supabase `401`s (there are none now). Live auth/data needs the console
setup in §6.

---

## 3. Migration status

Branch **`migrate-to-firebase`**, 3 commits (NOT in `main`, NOT pushed):

| Commit | Phase | What |
|---|---|---|
| `9bca2c2` | 1 + 2 | Firebase SDK + `src/integrations/firebase/client.ts`; **auth** ported (`ClaudeAuth.tsx`) |
| `5267fdc` | 3 | **core quiz** data layer → Firestore |
| `de0546e` | 4 | **forum** hooks → Firestore |

> ⚠️ The working tree also has **~55 UNRELATED pre-existing uncommitted changes**
> (ads, nav, SEO, footer, etc.) that are **not part of this migration** — they were
> already there. The 3 commits above were made by staging only the migration
> files, deliberately leaving those 55 alone. Do not fold them into migration
> commits.

### Done
- **Phase 1 — foundation:** `src/integrations/firebase/client.ts` exports `auth`,
  `db` (Firestore), `storage`, `googleProvider`, `isFirebaseConfigured()`. Config
  read from `VITE_FIREBASE_*` env vars (see §5).
- **Phase 2 — auth:** `src/ClaudeAuth.tsx` runs on Firebase Auth — email/password,
  **Google popup**, and **email-link invites** (completion handled on load).
  Profile stored at Firestore `user_profiles/{uid}`, created on first sign-in.
  Public API unchanged (`useClaudeAuth()`, `user.id`, `session.user.id`,
  `profile.exam_track`), so consuming pages were not touched. Revocation +
  RE1/RE5 `TrackChooser` preserved. `src/lib/admin.ts` is pure logic (email
  allowlist `ADMIN_EMAILS`) — unchanged.
- **Phase 3 — core quiz:** `src/hooks/useRE1Questions.ts`,
  `src/hooks/useRE1Session.ts`, `src/components/re1/RE1LessonBlock.tsx`,
  `src/pages/re1/RE1ResultsPage.tsx`, `src/pages/DeeperKnowledge.tsx`,
  `src/pages/AdminPage.tsx` (user list + revoke + Firebase email-link invite).
- **Phase 4 — forum:** `src/hooks/useForumGroups.ts`, `src/hooks/useForumRoom.ts`.

### Key translation patterns used (keep these conventions)
- Firestore can't combine **two `in` filters** or do equality+`orderBy` on
  different fields without composite indexes → **fetch by one filter, then
  filter/sort client-side.** The question bank and forum are small; this is
  intentional to avoid managing composite indexes.
- **Deterministic doc IDs** for per-user/pair rows so writes are idempotent (no
  server-side `upsert`):
  - `re1_user_question_history` → `{uid}_{questionId}`
  - `user_profiles` → `{uid}`
  - `forum_group_members` → `{groupId}_{userId}`
  - `forum_check_ins` → `{uid}_{track}_{day}`
  - `forum_post_votes` → `{postId}_{userId}`
- Multi-doc atomic writes use Firestore `writeBatch`.
- Current user in non-React-context code: `auth.currentUser?.uid`.

---

## 4. Firestore data model (collections)

Doc id = the row's `id`, except the per-user/pair rows above. Field names kept
from Supabase; `auth.users(id)` FKs become the Firebase Auth **uid** string.

- `user_profiles/{uid}` — `{ user_id, email, exam_track: 'RE1'|'RE5'|null, is_revoked, created_at, updated_at }`
- `re1_questions/{id}` — `{ topic_tag, complexity_level (1–4), is_active, correct_answer, ... }`
- `re1_user_sessions/{autoId}` — `{ user_id, session_type, completed_at, total_questions, correct_answers, score_percent, time_taken_secs, answers, topic_breakdown }`
- `re1_user_question_history/{uid}_{qid}` — `{ user_id, question_id, attempts, correct_count, last_seen_at, last_correct_at }`
- `dk_topics/{id}` — `{ slug, sort_order, ...content }`
- `forum_groups/{autoId}` — `{ name, slug, description, kind, track_scope, created_by, created_at }`
- `forum_group_members/{groupId}_{uid}` — `{ group_id, user_id }`
- `forum_threads/{id}` — `{ track, day, type ('daily'), ... }`
- `forum_posts/{id}` — `{ thread_id, parent_post_id, body, is_hidden, is_check_in, trust_state, upvotes, created_at }`
- `forum_check_ins/{uid}_{track}_{day}` — `{ user_id, track, day, confidence }`
- `forum_post_votes/{postId}_{uid}` — `{ post_id, user_id, value }`

The original Supabase schema (source of truth for columns + the old RLS, which
Phase 5 rules must re-encode) is in `supabase/migrations/*.sql`, plus the
function `is_forum_moderator()`.

---

## 5. Firebase config / secrets

The `re5pro` web config is in **`.env` / `.env.local`** (gitignored) as
`VITE_FIREBASE_*`; placeholders are in `.env.example`. `projectId = re5pro`.
(Firebase web config is public by design — it ships to the browser — but it's
kept in env files for consistency.) If the env file is missing, recreate it from
`.env.example` with the `re5pro` values from the Firebase console
(Project settings → Your apps → SDK config).

---

## 6. PHASE 5 — what's left (for Grok)

### A. Safe code work (no effect on the live site) — done on the Phase 5 PR
(`firestore.rules`, `storage.rules`, indexes/config, Supabase dead-code removal).

1. **Security rules + config files:**
   - `firestore.rules` — require `request.auth != null`; re-encode the old RLS:
     users read any profile but only an **admin** may flip `is_revoked`/roles; a
     user may create only their own `user_profiles/{uid}`; quiz tables read for
     signed-in users, per-user write constrained to `{uid}` in the doc id;
     forum read for signed-in, writes constrained to author / group membership;
     honour `is_forum_moderator()` equivalent for hide/moderation.
   - `storage.rules` — auth required (attachments, if any).
   - `firestore.indexes.json` — likely empty (client-side sort avoids composite
     indexes); add only if a query is later moved server-side.
   - `firebase.json` — add `firestore` (rules + indexes) and `storage` (rules)
     blocks.
2. **Dead-code cleanup:** delete `src/integrations/supabase/client.ts` and
   `src/integrations/supabase/types.ts`; `npm rm @supabase/supabase-js`; remove the
   `db:setup`/`db:update` scripts + `scripts/apply-supabase.mjs` etc. if unused.
   Re-run `npx tsc --noEmit` (expect 0) and `npm run build`.

### B. Owner-dependent (⚠️ the cut-over is outward-facing — CONFIRM with the owner before anything touches production)
3. **Console setup in `re5pro`:** Authentication → enable **Email/Password**,
   **Google**, and **Email link (passwordless)** for admin invites; create the
   **Firestore** database (production mode); enable **Storage**; add authorized
   domains `localhost`, `re5-prep.co.za`, `www.re5-prep.co.za`. Bootstrap the
   first admin: sign up with an email in `ADMIN_EMAILS` (currently
   `lungi09@gmail.com`).
4. **Deploy rules:** `firebase deploy --only firestore:rules,firestore:indexes,storage`
   (needs `firebase login` + project `re5pro`).
5. **Data import** from the owner's Supabase dump (project `jxjqnjixvpnbybjpbxgu`)
   into the collections in §4. `re1_questions` + `dk_topics` can instead be
   re-seeded from the repo's `supabase/migrations/*.sql`. **Users cannot be
   imported with passwords** — existing users re-register / reset on Firebase.
6. **Cut-over:** set the Vercel **production** env to the `VITE_FIREBASE_*` vars,
   merge `migrate-to-firebase`, and deploy. Verify sign-in, a practice set, a mock
   exam + results, Deeper Knowledge, and the forum against live Firestore before
   calling it done. Keep the Supabase project around until verified (rollback).

---

## 7. Guardrails / gotchas
- **Do not deploy or point production at Firebase until it's verified** — the live
  site at www.re5-prep.co.za must keep working on Supabase until then.
- The **~55 unrelated uncommitted changes** in the working tree are not part of
  this migration — don't sweep them into migration commits.
- Branch is **local only** — push it if Grok works via GitHub.
- The RE5 Supabase project (`jxjqnjixvpnbybjpbxgu`) is on a **separate account**
  from any Supabase tooling wired into this machine; don't confuse it with the
  k53 project.
- **Open decision still pending from the owner:** confirm existing users
  re-registering on Firebase is acceptable (passwords can't be exported).
