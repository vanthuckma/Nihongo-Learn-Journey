# Nihongo Pro — Release roadmap / Build 16

## Audit of supplied Build 15
Baseline and modified build passed npm run check (syntax, content, ID snapshot, store tests). This is not browser or iOS certification. Existing 8618 cards and 331 grammar entries retained, not individually linguistically reviewed. 62 → 66 dialogues; 56 new bilingual turns, 16 key words, 8 patterns, 4 roleplay variants. Ten dialogues use category images rather than unique images. No existing IDs removed.

## P0 — before commercial release
- Review every Japanese entry with native reviewer; record reviewer, revision and status. Verify readings in context, translations, register, technical accuracy. No claim of official exhaustive JLPT list. Prioritize N1 coverage and missing examples.
- Confirm licenses in CREDITS.md, including font license notices, song rights per territory, images and source data; do not distribute uncertain assets. No commercial clearance claimed.
- Test upgrade B15→B16 with two tabs, offline, interrupted install, stale CDN and old data. Cache-first navigation and version-scoped reads reduce mixed-version risk; deployment atomicity still needs testing. Content hash currently based on IDs only: migrate to canonical payload hash in next release, with backward compatibility.
- Shadowing: test permission denial, navigation during recording, backgrounding, audio cancellation and offline TTS on real iPhone. Existing recording lifecycle and auto-play races remain open. Recognition is text similarity, not pronunciation scoring. Add explicit recording cleanup and cancellable sessions before release.
- Test malicious imports, storage quota, corrupt backups, rollback and data retention. Admin UI is not a security boundary. Review privacy disclosures against actual speech service behavior.
- Capacitor native build: use supported Xcode/macOS and current Apple requirements, add microphone/speech usage descriptions if needed, privacy manifest as applicable, validate offline assets and native lifecycle. No native build or signing performed.

## P1 — content and UX
- Expand in reviewed batches: IT requirements, incident triage, database, PLC commissioning, customer acceptance, daily banking, childcare, rental, transport. Each lesson: goal, roles, 12–24 turns as appropriate, vocabulary readings, grammar, comprehension, roleplay and audio segments. Preserve IDs; add stable line IDs before changing existing line order.
- Add dedicated shadowing scripts with contextual readings, phrase boundaries, repeat and self-assessment. Validate actual Japanese voices; no guarantee of offline voice availability.
- Test iPhone small screen, large text, dark mode, VoiceOver, contrast, safe area, keyboard and tap targets. No visual browser review performed in this pass.

## P2 — release and growth
- Separate app version/build, schema and content version; data-only content updates with validated manifests, integrity and rollback. Do not download executable code to bypass store review.
- TestFlight pilot, privacy policy, support URL, screenshots, age rating, rights review, App Store submission. Later consider paid features and applicable store payment rules.
- Track learning completion, qualitative feedback and defects without collecting unnecessary personal data.

## Acceptance
Release only after P0 evidence is recorded. CI here runs existing checks; it is not a substitute for device tests or native review. Build 16 is a development candidate, not App Store ready.
