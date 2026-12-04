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
- Original listening exercises can build on this later. They are not part of this change.

## Manual checks still to do

Automated tests mock speech. On real devices, confirm a word and an example play in Korean, a second tap stops it, and leaving the page stops it:

1. Chrome on Mac.
2. Safari on Mac.
3. Safari on iPhone, and the Home Screen app, including in Airplane Mode.

If an iPhone has no Korean voice: Settings → Accessibility → Spoken Content → Voices → Korean (menu names may differ by iOS version).
