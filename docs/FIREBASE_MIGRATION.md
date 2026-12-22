# RE5/RE1 App — Supabase → Firebase Migration Plan

Status: **in progress** · Branch: `migrate-to-firebase` · Target Firebase project: **`re5pro`**
Last updated: 2026-12-22

## Goal
Move the app's database off **Supabase** (Postgres + Supabase Auth + RLS, project
`jxjqnjixvpnbybjpbxgu`) and onto **Firebase** (Cloud Firestore + Firebase Auth +
Storage, project `re5pro`). Done on a branch; the **live site at
www.re5-prep.co.za stays on Supabase until this is verified and deployed**.

## Decisions (from the owner)
- New Firebase project **`re5pro`** (config already added to `.env` / `.env.local`).
- Existing data comes across via a **SQL/CSV dump** (owner provides).
- Existing users **re-register / reset password** on Firebase Auth (Supabase
  password hashes can't be exported). *Pending explicit confirmation.*

## Current Supabase surface (what has to change)
Firebase SDK added at `src/integrations/firebase/client.ts` (`auth`, `db`,
`storage`, `googleProvider`). The Supabase client lives at
`src/integrations/supabase/client.ts` and is used by:

| File | Tables / auth used | Verbs |
|---|---|---|
| `src/ClaudeAuth.tsx` | Supabase Auth (email+pw, **Google**), `user_profiles` | auth, select, update |
| `src/pages/AdminPage.tsx` | `user_profiles`, Auth **magic-link invite** (`signInWithOtp`) | select, order, update |
| `src/hooks/useRE1Questions.ts` | `re1_questions` | select, eq |
| `src/hooks/useRE1Session.ts` | `re1_user_sessions` | insert |
| `src/components/re1/RE1LessonBlock.tsx` | `re1_user_question_history` | select, eq, upsert |
| `src/pages/re1/RE1ResultsPage.tsx` | `re1_user_question_history` / sessions | select, eq, single |
| `src/pages/DeeperKnowledge.tsx` | `dk_topics` | select, order |
| `src/hooks/useForumGroups.ts` | `forum_groups`, `forum_group_members` | select, insert, upsert, delete |
| `src/hooks/useForumRoom.ts` | `forum_threads`, `forum_posts`, `forum_check_ins`, `forum_post_votes` | select, upsert, order |
| `src/integrations/supabase/types.ts` | generated DB types | — |
| root `client.ts`, `types.ts`, `DeeperKnowledge.tsx` | stray duplicates (not in `src/`) | delete / ignore |

## Firestore data model (collections)
Doc id = the row's `id` (or the auth uid where the row is per-user). Keep the
same field names. `auth.users(id)` FKs become the Firebase Auth **uid** string.

- **`user_profiles/{uid}`** — `{ email, exam_track: 'RE1'|'RE5'|null, is_revoked, roles?, created_at, updated_at }`
- **`re1_questions/{id}`** — public question bank (seeded from repo SQL)
- **`dk_topics/{id}`** — public Deeper Knowledge topics
- **`re1_user_sessions/{id}`** — `{ user_id, ... }`
- **`re1_user_question_history/{id}`** (or `{uid}_{questionId}`) — per-user history
- **Forum:** `forum_groups/{id}`, `forum_group_members/{id}` (`{group_id}_{user_id}`),
  `forum_threads/{id}`, `forum_posts/{id}`, `forum_post_votes/{postId}_{uid}`,
  `forum_check_ins/{id}`, `forum_escalations/{id}`, `forum_tutor_actions/{id}`,
  `forum_badges/{id}`, `forum_user_badges/{id}`, `forum_user_reputation/{uid}`

Relational reads (joins) become either denormalized fields or client-side
lookups, following the pattern already used in the funding-tracker migration.

## Auth migration (`ClaudeAuth.tsx`)
- Email/password → `signInWithEmailAndPassword` / `createUserWithEmailAndPassword`.
- Google → `signInWithPopup(auth, googleProvider)`.
- Magic-link invite in AdminPage → Firebase `sendSignInLinkToEmail` (or an admin
  creating the account + password reset email).
- Session → `onAuthStateChanged`; profile loaded from `user_profiles/{uid}`.
- Revocation (`is_revoked`) and the RE1/RE5 **TrackChooser** keep working, reading/
  writing the Firestore profile doc instead of the Supabase row.
- Replace `Session`/`User` from `@supabase/supabase-js` with Firebase `User`.

## Security rules (replace RLS)
Write `firestore.rules`:
- `re1_questions`, `dk_topics`: read for any signed-in user; writes admin-only.
- `user_profiles/{uid}`: a user reads/updates **their own**; a user cannot set
  `is_revoked`/roles on themselves; admins manage all (role claim or admin doc).
- `re1_user_sessions`, `re1_user_question_history`: owner-only (`resource.data.user_id == request.auth.uid`).
- Forum: read for signed-in users; writes constrained to the author / group
  member / moderator — mirrors the Postgres policies (moderator check via an
  admin/role claim, not the SQL `is_forum_moderator()` function).
Plus `storage.rules` if any uploads are added later.

## Data migration (needs the owner's dump)
1. Owner exports the Supabase tables (SQL or CSV) from project `jxjqnjixvpnbybjpbxgu`.
2. A one-off Node script (`scripts/migrate-to-firestore.ts`) reads the dump and
   writes each table into its Firestore collection via the Admin SDK (service
   account key for `re5pro`), mapping `user_id` → Firebase uid.
3. `re1_questions` and `dk_topics` can instead be re-seeded from the repo's
   `supabase/migrations/re1_seed_questions*.sql` (no user data involved).
4. **Users:** cannot be imported with passwords. Existing users re-register (same
   email) or receive a password-reset/invite; their `user_profiles` + history can
   be re-linked by email once they sign in, or pre-created by uid if we export the
   Supabase auth user list (ids won't match Firebase — prefer email re-link).

## Phases (recommended order)
1. **Foundation** ✅ — branch, `firebase` dep, `src/integrations/firebase/client.ts`, env.
2. **Auth** ✅ — `ClaudeAuth.tsx` ported to Firebase Auth (email/pw + Google), profile at
   `user_profiles/{uid}`, revocation + TrackChooser kept, same public API (`useClaudeAuth`,
   `user.id`, `profile.exam_track`). Builds + type-checks clean; app runs, Firebase inits with
   no errors. *Remaining:* AdminPage's magic-link invite (`signInWithOtp`) is still Supabase —
   moves in Phase 3. Live sign-in needs the console providers enabled (below).
3. **Core quiz** ✅ — `useRE1Questions`, `useRE1Session`, `RE1LessonBlock`
   (quiz + `re1_user_question_history` upserts, batched, doc id `{uid}_{qid}`),
   `RE1ResultsPage`, `DeeperKnowledge` (`dk_topics`), `AdminPage` (`user_profiles`
   list + revoke + Firebase **email-link invite**, completion wired into
   `ClaudeAuth`) all on Firestore. Two-`in` Supabase queries → fetch-active-then-
   filter-client-side (no composite indexes). Builds + type-checks clean; pages
   render (empty until the bank is seeded in Phase 5). Email-link invite needs
   **Email link sign-in** enabled in the console.
4. **Forum** ✅ — `useForumGroups` (`forum_groups`, `forum_group_members` doc id
   `{groupId}_{userId}`) and `useForumRoom` (`forum_threads`, `forum_posts`,
   `forum_check_ins` id `{uid}_{track}_{day}`, `forum_post_votes` id `{postId}_{uid}`)
   on Firestore. Equality-only queries + client-side filter/sort (no composite
   indexes); best-effort writes keep the demo fallback. **No app file imports
   Supabase anymore** — only the orphaned `integrations/supabase/client.ts` + its
   `types.ts` remain (removed in Phase 5). Builds + type-checks clean.
5. **Rules + data import + verify**, then cut the live site over (env + deploy).
   Code/config for Phase 5 is in this branch: `firestore.rules`, `storage.rules`,
   `firestore.indexes.json`, `firebase.json`, `.firebaserc` (`re5pro`). Orphaned
   Supabase client/types/deps are removed. `supabase/migrations/*.sql` and the
   `dk_topics` SQL dump stay in-repo so the question bank and topics can be
   re-seeded. Console setup, data import, rules deploy, and production cut-over
   remain owner-assisted. Live `www.re5-prep.co.za` stays on Supabase until then.

## One-time Firebase console steps (owner, can't be done from code)
In project **`re5pro`**:
1. **Authentication** → enable **Email/Password** and **Google** providers; add
   `www.re5-prep.co.za` + `re5-prep.co.za` to Authorized domains.
2. **Firestore Database** → create (production mode).
3. **Storage** → enable (if needed).
4. Generate a **service account key** (Project settings → Service accounts) for the
   data-import script. Keep it out of git.
5. Deploy rules once written: `firebase deploy --only firestore:rules,storage --project re5pro`.

## Verification (before any cutover)
- `npm run build` clean.
- `npm run dev`: sign up (email + Google), pick a track, take an RE1 quiz,
  results + history persist to Firestore, Deeper Knowledge loads, forum basics work.
- Confirm Firestore collections populate; Supabase remains the live backend until
  the owner approves swapping env + deploying.

## Rollback
Everything is on the `migrate-to-firebase` branch and a separate Firebase project.
`main` and the live Supabase site are untouched. Abandoning = delete the branch.
