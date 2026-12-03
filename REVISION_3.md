# Music Theory UI — revision 3

## Changes
- All four mnemonic devices use the same restrained inset-card treatment, emphasized initials, mapped note names, purpose, scope/direction, and context.
- Preserve “Cool Guys Dance And Eat Breakfast”; show F-sharp and C-sharp explicitly as the two appended keys. Add the counterclockwise phrase discussed in the revision notes.
- Scales link to the matching circle selection with its key-signature explanation expanded. Return links retain the scale form, hand, direction, tempo, and label preference.
- URL query parameters support reloads, bookmarks, copy-link, browser Back/Forward, invalid-input fallbacks, and distinct enharmonic spellings. Practice history is not included.
- Native external anchors request a new tab with noopener/noreferrer and visible text announcing that behavior.
- sources.js records the five current source URLs, supported material, verification method, and last-check date (2026-12-03). All five pages were retrieved and their relevant sections inspected. Recheck before each release; never advance the date without checking. A failed automated retrieval means unverified, not necessarily broken.

## Structure
learning.js imports the existing version-2 app and provides an additive navigation/presentation layer. It relies on the current view IDs, control IDs, mnemonic summary labels and selected-circle markup; keep these contracts in sync when changing app.js. The observer watches only top-level view replacement to avoid playback/highlight update loops. Audio, fingering data, reading progress storage, and the original app are not replaced.

## Checks performed
JavaScript syntax checks; isolated browser integration against a fixture reproducing version-2 navigation/DOM contracts; 60 key/mode/direction URL round trips; B-flat contextual explanation; return-state restoration; reload and Back/Forward; enharmonic key identity; four mnemonic cards with 28 emphasized initials; invalid URL fallbacks; and new-tab/opener isolation against a mocked destination. No browser errors occurred in these checks.

These are not a full live-site regression test. Physical iPad/Safari link handling and end-to-end testing against the deployed application remain release-verification tasks. No claim is made that sources will remain available indefinitely.
