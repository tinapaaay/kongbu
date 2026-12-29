# ADR-003: Tap-to-hear Korean with the device's own voices

**Status:** Accepted · **Date:** 4 December 2026 · **Issue:** #19

## Context

Learners want to hear vocabulary and lesson examples. Kongbu is a free static site on GitHub Pages that works offline, has no accounts, and promises that ordinary study never contacts another website (tested in `tests/e2e/offline-and-privacy.spec.ts`). Textbook audio may not be redistributed.

## Options

| Option | Cost | Privacy | Offline | Quality | Licensing |
| --- | --- | --- | --- | --- | --- |
| Our own recordings | Recording time for every word and example; grows with each chapter | Good | Only if cached | Best | We would own them |
| Paid speech API | Paid; needs a secret on a server | Text goes to a provider | No | Good | Provider terms |
| Browser speech (Web Speech API, `speechSynthesis`), **device voices only** | Free | Text stays on the device | Yes, where a Korean voice is installed | Good on Apple devices; varies elsewhere | The device's own voices; nothing is redistributed |
| Browser speech, any voice | Free | Chrome's "Google" voices send the text to Google | No for those voices | Good | Provider terms |

## Decision

Use browser speech with **only voices that run on the device** (`SpeechSynthesisVoice.localService === true`) whose language is Korean. Never fall back to a network voice or a non-Korean voice: an English voice reading Hangul is worse than silence.

Checked on 4 December 2026:

- **Mac (Safari and Chrome):** macOS has ten built-in Korean voices, including Yuna. They are local, so they work offline.
- **iPhone Safari and the Home Screen app:** iOS normally includes Korean voices (Yuna). Not yet tested on a real device: see "Manual checks" below.
- **Chrome on other systems:** depends on the system's installed voices. Chrome's own "Google 한국의" voice is a network voice, so Kongbu ignores it.

## Consequences

- Free, no secrets, nothing to license, and no new network requests. Playback works offline wherever a Korean device voice exists.
- Quality and availability depend on the device. When no Korean voice is available, or the browser has no speech support, the button says "No Korean voice on this device", and studying continues as text.
- Playback is only ever started by a tap or key press. Starting a new clip stops the previous one, pressing again stops it, and leaving the screen stops any speech, so nothing overlaps or keeps talking after navigation.
- Original listening exercises build on this: see "Listening practice" below.

## Listening practice (issue #21, 5 December 2026)

The pilot (Chapter 16, 8 items) uses the same device voices rather than recordings. Options weighed:

- **Our own recordings:** best quality, but someone has to record every script, and the files make each chapter download much bigger.
- **Generated audio files** (a speech service, or the Mac's voices saved to files): consistent sound, but the service's or Apple's licence terms would have to allow publishing the files, and it needs a key or a manual export step.
- **Device voices, chosen:** free, private, offline, nothing to license or host. Sound differs between devices, which the README says.

Rules carried over: playback only on request, one clip at a time, stop on Stop, Next and leaving. A dialogue is queued line by line inside the tap (iPhone allows speech only from a tap), with a lower pitch for a man and a higher one for a woman.

**Two voices (8 December 2026).** When the device has two or more Korean voices, dialogues use two of them: the woman gets a female-named voice (Yuna, Sora…) and the man a male-named one (Minsu, Jinho…), at normal pitch. The Web Speech API reports no gender, so names are the only clue; a second voice that isn't clearly male keeps the lower pitch. With one voice, the pitch trick remains. Novelty voices ("Grandma", "Grandpa") are used only if nothing else exists. Each item stores `audio: { source: 'device-speech', licence }`, so a later switch to recordings is a content change, not a redesign. Listening results are not saved in the pilot, so saved data stays at version 9.

**Stopping and failing (16 December 2026).** Some browsers list their voices up to 1.5 seconds late. A clip still waiting for them is dropped if you stop it, start another or leave the screen, so nothing starts talking on the next page. Reloading or closing the page stops speech too. A stopped clip and a failed one both arrive as an "error" from the browser; only a real failure shows a message, and it never marks an answer. If a browser neither plays nor reports an error, Kongbu can't tell: the button stays on Stop, and you can press it and try again.

## AI tutor replies (issue #52, 29 December 2026)

The tutor's Korean replies and corrected sentences use the same Listen button and rules: device voices only, on request, one clip at a time, stopped on leaving or opening another conversation. The text is already on screen, so hearing it makes no request, costs nothing and uses none of the tutor's daily allowance. English explanations are never read.

**Speaking to the tutor is left out.** A browser's speech recognition can send the recording to Apple or Google, and a paid service would need a key and a cost limit. Either would break the promise that no audio leaves the device. Adding it later needs its own decision record covering privacy, consent and cost. Learners can already use their keyboard's own dictation, which their device controls.

## Manual checks still to do

Automated tests mock speech. On real devices, confirm a word and an example play in Korean, a second tap stops it, and leaving the page stops it:

1. Chrome on Mac.
2. Safari on Mac.
3. Safari on iPhone, and the Home Screen app, including in Airplane Mode.
4. Listening (`/learn/16/listening`) on all three: a two-speaker item plays every line in order with two pitches, Stop and Next stop it, and with Korean voices removed the screen offers the script. Also: Back and reload stop it, and it plays in Airplane Mode after one online visit.

5. An AI tutor reply plays in Korean, and a second tap or opening another saved session stops it.

If an iPhone has no Korean voice: Settings → Accessibility → Spoken Content → Voices → Korean (menu names may differ by iOS version).
