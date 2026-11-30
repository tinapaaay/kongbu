# Local AI tutor

## Start it

Requires Node 22.18+ (the backend imports the shared TypeScript contract using Node's built-in type stripping), dependencies already installed, and an OpenAI API account with credits and model access. API billing is separate from a ChatGPT subscription.

1. Copy `.env.tutor.example` to `.env.tutor.local`.
2. Edit that private file on your computer and set `OPENAI_API_KEY`. Do not paste the key into chat, the website, a `VITE_` variable, or Git. The file is ignored; the committed example is empty.
3. Run `npm run tutor:server` in one terminal.
4. Run `npm run dev` in another. Open a chapter and choose **AI grammar & role-play**.

The default model is `gpt-6.1-terra`; change `OPENAI_MODEL` in the private server file if your API project uses another model supporting Responses and strict structured outputs. Restart the backend after changing configuration. The server logs only whether a key is configured, never its value. `/api/tutor/health` exposes only that boolean.

The server binds to `127.0.0.1:8787`. Vite proxies `/api/tutor` to it, so the browser uses the same site origin and never sees the OpenAI credential. Local frontend origins on ports 5173 and 4174 are accepted. If Vite uses another port, set `TUTOR_ALLOWED_ORIGINS` to a comma-separated list of its exact browser origins and restart the backend. These are origin checks, not public-user authentication.

## What goes where

- `src/domain/tutor.ts`: shared runtime schemas and types, the eight-reply limit, and correction-count summaries. It imports no textbook content. Both frontend and backend validate the same shape.
- `src/features/tutor/`: chapter setup, conversation, corrections, retry, saved-session selection, and summary UI. Korean is rendered as text, never HTML from the model.
- `src/tutor/client.ts`: calls the application's backend; no provider key or provider request is present in frontend code.
- `server/tutor.mjs`: fixed teaching instructions, bounded conversation context, strict Responses output schema, timeout and output validation.
- `server/index.mjs`: loopback HTTP server, origin and JSON checks, a 64 KiB body limit, two concurrent calls, and 40 requests per process per hour. The request window resets on restart. Each request allows at most 2,200 output tokens. These are local request limits, not a guarantee of a particular API bill.
- Learner-data schema **7** adds `tutorSessions`. Migration 6 → 7 preserves all existing quiz, word, drill, and guided-study records. The localStorage key remains **`hangul-lab:learner-data`**. The repository preserves longer conversations against delayed shorter saves from another tab; simultaneous different replies at the same turn remain a single-tab workflow.

The request contains the chosen chapter's vocabulary and original grammar explanation, session settings, and this conversation only. The tutor does not inherit ChatGPT memories or this development chat. It has no web or other tool access. Requests use `store: false`; this does not promise zero provider retention. See OpenAI's API data policy before entering sensitive information.

No AI reply can create a scored quiz attempt or mark a chapter mastered. Corrections must quote a substring of the current learner message and name a known grammar id or a small general category. Summaries aggregate those recorded corrections deterministically. The UI and backend both stop after eight learner replies. An opening greeting is not counted as a learner reply.

## Failures and limits

Missing key: the backend returns a clear setup error. Missing server, timeout, rate limit, refusal, incomplete JSON, or a misattributed correction: show an error and retain the unsent reply for retry. No failed turn is recorded. Moving away cancels the browser request; an already-started provider request may still finish and incur usage. Refresh restores saved conversation, not unsent drafts. AI output still needs learning-quality evaluation: the prompt requests beginner language and chapter scope, but a schema cannot prove linguistic correctness.

This is a local prototype. Before connecting the public Pages app, choose and deploy a backend with user authentication, durable usage limits, HTTPS, origin configuration, and a privacy policy. Do not expose this loopback server through a public tunnel or hide a shared access secret in the frontend. `VITE_TUTOR_API_URL` can select an eventual public API endpoint; it must never contain credentials.

## Verification

`npm run verify` includes server tests with a stubbed OpenAI transport and browser tests with deterministic API fixtures. They exercise boundaries without using paid API credits. A passing fixture test does not establish that a real model response was observed. Configure a private key and perform a short real-session smoke test before relying on teaching quality.

Official references: [Responses quickstart](https://developers.openai.com/api/docs/quickstart), [structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs), [model](https://developers.openai.com/api/docs/models/gpt-6.1-terra), [API key safety](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety).
