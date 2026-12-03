# Music Theory UI — design guidelines

Living feature contract. Consult this document before implementation and review it before every release. The project is Music Theory UI, not Piano Compass.

## D1 — Concise by default
- Use 2–3 short, selection-specific bullets under “Key ideas”.
- Prefer clear labels, one idea per bullet, and meaningful headings.
- Put optional sources, detail and trivia in collapsible sections. Do not invent a fact to fill a panel.

## D2 — Clear hierarchy and state
- Choose Scale → Key/tonic → Form/variant before technique controls.
- Make Major and Minor explicit. Disable irrelevant controls.
- Prominently name the exact selected pattern, tonic, hand and direction.
- Explain any reset. Preserve written enharmonic identity.

## D3 — Learn through connections
- Link from a question to a preconfigured explanation, expanded on arrival.
- Preserve return settings, reload/bookmark behaviour, and browser Back/Forward.
- Put configurations, never personal progress, in shareable URLs.

## D4 — Consistent mnemonics
- Use subtle inset cards with purpose, direction/scope, emphasized initials, mapped musical symbols, and a short explanation.
- Distinguish key order from accidental order. Preserve the user's “Cool Guys…” wording and its explicit appended F-sharp/C-sharp.

## D5 — Obvious practice and unambiguous feedback
- Clearly label the quiz area and make quiz-focus state explicit with text and aria-pressed.
- Green: the user's correct answer. Orange: the user's wrong answer.
- Reveal the correct answer after a mistake with a neutral outline and label, not a green success state.
- Do not rely on colour alone. Keep explanations readable after answers are disabled.

## D6 — Selection-aware, culturally precise content
- Keep shared theory, per-form ideas, per-key relationships and instrument technique separate.
- Use precise tradition names, variants and scope. No unsupported popularity ranking or catch-all “exotic” section.
- A maqam is not merely an equal-tempered scale; explain jins/ajnas and melodic development simply.
- Put important tuning/playback limitations beside playback controls. A generated practice idea is not an authenticated traditional phrase.

## D7 — Evidence and honest limits
- Verify source destinations AND relevant content before release; record dates and what they support.
- Failed retrieval means unverified, not automatically broken.
- External sources request a new tab and announce that behaviour.
- Never guess instrument fingerings. Keep verification and octave span explicit.
- Do not claim physical iPad testing or speaker audibility from a desktop browser test.

## D8 — Touch-first and maintainable
- Preserve touch-sized controls, visible keyboard focus and readable contrast.
- Test variable-length patterns, each hand/direction, small screens and persistence.
- Store catalogue patterns and context as data; keep tuning/fingering extensible for future instruments.

## Release checklist
- [ ] Feature notes reference the applicable D1–D8 rules.
- [ ] Automated syntax, interval/spelling, routing and UI checks pass.
- [ ] Source checks and declared limitations are current.
- [ ] Review on a narrow viewport and a touch-sized viewport.
- [ ] Obtain approval for exact repository changes before pushing.
- [ ] After deployment, verify the live app and perform physical iPad/Safari checks; record remaining gaps.
