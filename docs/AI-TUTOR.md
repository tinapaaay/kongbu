# Local AI tutor

## Start it

Requires Node 22.18+ (the backend imports the shared TypeScript contract using Node's built-in type stripping), dependencies already installed, and a Google AI Studio account with an eligible Gemini Free Tier project. A Gemini/Google AI Pro app subscription is not needed for this setup.

1. Copy `.env.tutor.example` to `.env.tutor.local`.
2. In [Google AI Studio](https://aistudio.google.com/apikey), choose a project that shows **Free Tier** with **no Cloud Billing account linked**. Create a Gemini API key there. Do not enable billing, redeem Cloud credits into this project, or choose a paid tier for this trial.
3. Edit the private file on your computer and set `GEMINI_API_KEY`, then `GEMINI_FREE_TIER_CONFIRMED=true` after verifying that project. Do not paste the key into chat, the website, a `VITE_` variable, or Git. The file is ignored; the committed example is empty.
4. Run `npm run tutor:server` in one terminal.
5. Run `npm run dev` in another. Open a chapter and choose **AI grammar & role-play**.

The only allowed model is `gemini-3.5-flash-lite`, currently listed with free text input/output on Google's Free Tier. Other model values fail before sending a request. Restart after configuration changes. The backend reads only `GEMINI_API_KEY`; old `OPENAI_API_KEY` settings are unused. It never calls OpenAI, retries a quota error automatically, or falls back to another model/provider. No new npm dependency is required.

**Free Tier is a Google project setting, not a request parameter.** The API has no “free-only” request flag, and this backend cannot inspect a project's billing status using a Gemini key. `GEMINI_FREE_TIER_CONFIRMED` records an operator check and blocks requests until true; it cannot detect billing enabled later. Keep that project unbilled. If you later change project or billing, reset the confirmation to false and verify again. Quota exhaustion stops practice until quota resets; do not upgrade to continue this free setup.

The server logs only whether a key is configured. `/api/tutor/health` reports readiness, the model/provider and confirmation boolean, never credentials.

The server binds to `127.0.0.1:8787`. Vite proxies `/api/tutor` to it, so the browser uses the same site origin and never sees the Gemini credential. Local frontend origins on ports 5173 and 4174 are accepted. If Vite uses another port, set `TUTOR_ALLOWED_ORIGINS` to a comma-separated list of its exact browser origins and restart the backend. These are origin checks, not public-user authentication.

## What goes where

- `src/domain/tutor.ts`: shared runtime schemas and types, the eight-reply limit, and correction-count summaries. It imports no textbook content. Both frontend and backend validate the same shape.
- `src/features/tutor/`: chapter setup, conversation, corrections, retry, saved-session selection, and summary UI. Korean is rendered as text, never HTML from the model.
- `src/tutor/client.ts`: calls the application's backend; no provider key or provider request is present in frontend code.
- `server/tutor.mjs`: fixed teaching instructions, bounded conversation context, Gemini Interactions JSON output schema, timeout and output validation.
- `server/index.mjs`: loopback HTTP server, origin and JSON checks, a 64 KiB body limit, two concurrent calls, and 40 requests per process per hour. The request window resets on restart. Each request allows at most 2,200 output tokens. These are local request limits, not a guarantee of a particular API bill.
- Learner-data schema **7** adds `tutorSessions`. Migration 6 → 7 preserves all existing quiz, word, drill, and guided-study records. The localStorage key remains **`hangul-lab:learner-data`**. The repository preserves longer conversations against delayed shorter saves from another tab; simultaneous different replies at the same turn remain a single-tab workflow.

The request contains the chosen chapter's vocabulary, grammar meanings, explanations, complete conjugation rules and side notes, session settings, and this conversation only. Rule examples are included; the backend does not load or send the textbook PDF. New grammar fields are optional in the transport schema so older deployed clients remain compatible. They do not change saved learner data. The tutor does not inherit ChatGPT memories or this development chat. It has no web or other tool access. Requests use `store: false`; this does not promise zero provider retention. Google may use Free Tier inputs and outputs to improve products; do not enter personal or confidential information. `store: false` disables stored interaction state, not those free-service data-use terms.

No AI reply can create a scored quiz attempt or mark a chapter mastered. Corrections must quote a substring of the current learner message and name a known grammar id or a small general category. Summaries aggregate those recorded corrections deterministically. The UI and backend both stop after eight learner replies. An opening greeting is not counted as a learner reply.

## Saved corrections

A learner can keep a correction for practice (issue #22). The rules are in `src/domain/savedCorrections.ts`; the screen is `src/features/corrections/` at `/practice/corrections`.

- **Opt-in and saved once.** An item's id is its conversation id plus its turn number, so repeated clicks, a reload, a second tab, or saving from both the message and the summary all give one item. Saving again never undoes an edit. The same mistake in another turn is a separate correction and can be saved separately. In the summary, the button saves the example shown.
- **A full copy.** Each item holds the original wording, suggestion, explanation, concept, pattern, and where it came from (conversation, turn, date, mode). If the conversation is ever missing, the item still works and says the conversation is no longer saved, instead of showing a broken link. The app has no button to delete a conversation today; if one is added, saved corrections should stay, because the learner chose to keep them.
- **Edits sit beside the AI's wording.** They never replace it, so the label “AI suggestion · not teacher-checked” stays true, and a second label says “Edited by you”. Typing the AI's wording back removes the edit. If two tabs edit the same item, the last save wins; an edit to an item removed elsewhere does nothing.
- **Not graded, not recorded.** The repair, explanation and pattern name stay hidden until an attempt or an explicit reveal. The attempt is compared by the learner, then forgotten. No practice date, score or schedule is saved, so nothing can affect exams, mistakes or mastery. Adding a schedule later needs its own saved fields and rules.
- **Concepts.** A known grammar id links to its lesson. Vocabulary, word order, spelling, other, and any id the app doesn't know show the AI's pattern as plain text; no concept is created.
- **Privacy.** Items stay in this browser and in backups. They are never sent to the tutor and never become study content.

## Failures and limits

Missing key: the backend returns a clear setup error. Missing server, timeout, rate limit, refusal, incomplete JSON, or a misattributed correction: show an error and retain the unsent reply for retry. No failed turn is recorded. Moving away cancels the browser request; an already-started provider request may still finish and incur usage. Refresh restores saved conversation, not unsent drafts. The backend also rejects unchanged corrections (after Unicode and whitespace normalization), corrections quoting text absent from the current learner message, and unknown correction concepts. These are structural checks, not proof that a Korean correction is right. AI output still needs learning-quality evaluation: the prompt requests beginner language and chapter scope, but a schema cannot prove linguistic correctness.

The hosted deployment is a personal tutor, protected by a private access code and a durable shared usage counter. It has no public sign-up or individual accounts. Multi-user hosting would need separate authentication and per-user usage controls. Do not expose this loopback server through a public tunnel or hide a shared access secret in the frontend. `VITE_TUTOR_API_URL` can select an eventual public API endpoint; it must never contain credentials.

## Verification

`npm run verify` includes server tests with a stubbed Gemini transport and browser tests with deterministic API fixtures. They exercise boundaries without contacting a real provider. A passing fixture test does not establish that a real model response was observed. Configure a private key and perform a short real-session smoke test before relying on teaching quality.

For the context/retry reliability change, `CI=1 npm run verify` passed on 1 December 2026: **354 unit tests**, **77 browser tests passed**, and **10 existing Chromium-only accessibility skips** on Safari projects. Lint, type checks, design checks, production build, content splitting, secret scan and the worker dry-run build also passed. No live AI calls or deployment were performed.

Official references: [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing), [billing and free projects](https://ai.google.dev/gemini-api/docs/billing), [Interactions API](https://ai.google.dev/gemini-api/docs/interactions), [structured outputs](https://ai.google.dev/gemini-api/docs/structured-output), [API keys](https://ai.google.dev/gemini-api/docs/api-key).

## Duplicate sends and retry recovery

The browser assigns a random `Idempotency-Key` to each turn. A manual retry of the same turn reuses it; changing the message, settings or chapter guidance creates a new one. The key is transport metadata, not saved progress. No learner-data migration or storage-key change is needed.

The local server coalesces in-flight duplicate calls and caches completed replies in memory for a 15-minute window. Restarting the local server loses this protection. Hosted requests use the existing personal Durable Object for both quota and replay recovery, so a completed reply can be recovered after a worker restart. Replaying a success does not call Gemini or consume quota again. Reusing a key for different content returns 409. An absent key remains compatible with old clients, without replay protection.

A request with a known provider failure may be retried manually and consumes another reservation; there are no automatic retries. If the hosted object restarts after a provider call may have begun but before its result was saved, it returns 409 instead of risking a second call. The user must wait for the original 15-minute window to expire. Replay recovery is bounded, not a promise of exactly-once execution forever. Reloading the page loses an unsaved retry ID; unsent drafts already follow that same page-lifetime boundary.

The cleanup alarm follows [Cloudflare's Durable Object alarm scheduling](https://developers.cloudflare.com/durable-objects/api/alarms/). Expiry is enforced on reads even if cleanup is delayed. No credentials or conversation bodies are logged. The worker build is a dry run during verification; these changes require a separate authorized deployment before the public site uses them. Deploy the worker first, then the frontend: the older worker does not permit the new Idempotency-Key CORS header.

### Learning-quality review

Mocked tests cover unchanged/misattributed/unknown-concept corrections, valid responses without a correction, delivery of complete rule/side-note data, and final-turn instructions. They do not measure Gemini's Korean accuracy. Before treating the tutor as teacher-checked, evaluate accepted contractions and particle omissions, real learner errors, false positives, later-chapter grammar, and premature answer disclosure with a qualified Korean reviewer. No live AI calls are needed for the automated suite.

## Personal hosting on Cloudflare Workers Free

Deployed API: `https://kongbu-tutor.kongbu.workers.dev/api/tutor`. Its public `/health` endpoint reports readiness without credentials. Practice requests require the private code.

The frontend stays on GitHub Pages, preserving its origin and browser progress. Only `worker/index.mjs` is deployed to Cloudflare. It reuses the same Gemini adapter and validates the same request/reply shapes. No learner-data migration is needed for hosting.

- Use a **Workers Free** account and a **Gemini Free Tier** project without linked billing. Do not upgrade either account. Free limits fail closed rather than adding paid capacity. A model name alone cannot enforce Google's project billing state.
- `wrangler.jsonc` declares the API, its exact permitted origin `https://tinapaaay.github.io`, and one SQLite-backed Durable Object. SQLite Durable Objects are available on Workers Free. CORS permits that origin; the access code protects requests even if a script spoofs Origin.
- Generate a random `TUTOR_ACCESS_CODE` of at least 32 characters and keep it in `.env.tutor.local`, alongside `GEMINI_API_KEY`. Upload **only these two values** with Wrangler's encrypted secret storage, never as Wrangler vars or frontend build variables. The production code fails closed until both secrets and the verified Free Tier setting are present.
- The Durable Object atomically reserves **20 requests per UTC hour and 60 per UTC day**, across regions and restarts. Failed provider calls still count. It stores time-window counters and short-lived replay records: a request fingerprint, expiry and completed AI reply. It does not store full learner conversations or credentials. AI replies can contain quoted learner text. The replay window expires 15 minutes after the original request; a Durable Object alarm deletes expired records. This application expiry is not a promise about Cloudflare infrastructure backups or provider retention. When unavailable, no Gemini call is made. Cloudflare's own free quotas are separate.
- `npm run tutor:build` validates/bundles the Worker without publishing. `npm run tutor:deploy` publishes it after authentication. Keep `.wrangler/` and `.dev.vars*` ignored.
- Set GitHub Actions repository variable **`VITE_TUTOR_API_URL`** to `https://<your-worker>.workers.dev/api/tutor`. This URL is public configuration, not a credential. The Pages workflow uses it only for the production build; verification uses the local fixture endpoint.
- A complete eight-learner-reply session uses **nine requests**, including the opening: two full sessions fit the hourly allowance, six fit the daily allowance, assuming no other or failed calls. Provider quotas may stop practice earlier. The setup screen explains these limits.
- The hosted tutor asks for your private code before its first request. It is sent as an Authorization header over HTTPS, kept only in this tab's sessionStorage, and excluded from progress/backup data. It is not the Gemini key. If sessionStorage is blocked, the current page can still use the typed code.
- After deploying, check `/api/tutor/health`, verify an unauthenticated POST is rejected, then make one authorized request through the Pages app. Test a wrong code and a real Chapter 16 reply. Do not log request bodies, Authorization headers, or secrets. Worker observability is disabled in this config.

GitHub Pages needs the tutor frontend changes released as well as the endpoint variable. Publishing only the API does not update an older Pages build. `main` remains unchanged until the feature PR is merged or an explicitly approved branch release is dispatched.

Hosting references: [Workers Free pricing](https://developers.cloudflare.com/workers/platform/pricing/), [SQLite Durable Object free limits](https://developers.cloudflare.com/durable-objects/platform/pricing/), [Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/).
