# Music Theory UI

A touch-first learning environment connecting music theory with practice: explore, understand, recall, apply and revisit.

## Publish
In this repository open Settings > Pages, select Deploy from a branch, main, / (root), then Save. Open the URL GitHub displays after deployment in Safari on iPad, not the GitHub source viewer or a file preview.

## Features
Treble/bass landmarks and ledger-note recognition; note-name and exact-register keyboard responses; weighted review; local reading progress and JSON backups; all 15 conventional major/relative-minor signatures; interactive circle; major and natural/harmonic/classical melodic-minor scale spelling and audio; one-octave major/natural/harmonic fingering examples; signature, degree, reverse-degree and relative-key quizzes.

Melodic-minor fingering is unverified and intentionally omitted. This is not a complete rhythm or sight-reading course. Musical sources are linked in the Practice guide. No analytics, microphone, MIDI input or account sync. Reading progress stays in localStorage; clearing website data removes it. Hosting providers may keep access logs. Physical iPad/Safari testing remains outstanding. This distribution does not yet install an offline service worker.

## Development
No build tools or external libraries. Serve index.html with any static web server. See PROJECT_BRIEF.md for the UX direction.
