# Build 19 — Security & Stability

Base: Build 18 Music ZIP. No IDs or learning content changed.

- Restore: validate JSON size and dangerous keys, snapshot previous storage, write synchronously and roll back on write failure. Reload after restore to rebuild pack-derived DB. This is best-effort rollback, not an IndexedDB transaction; browser crash or rollback failure remains possible. Export a separate backup first.
- Content packs: reject invalid entries rather than silently accepting a partial pack. URL imports restricted to same origin, no redirects, 10 MB streaming limit. External packs remain available through manual JSON import. FNV checksum is not authentication.
- CSP: restrict scripts, network, media and objects; inline CSS remains allowed for existing templates. Removed inline image error handler; missing images use category fallback when no dedicated image is registered. Browser CSP compatibility still needs testing.
- Music: serialize writes within one tab, cap audio at 250 MB total (40 MB per file unchanged), guard detached views. Existing music is not deleted. Cross-tab races and browser storage quotas remain possible.
- Navigation: slightly larger labels and minimum touch height.

## Deployment
Export progress, keep music originals, copy ZIP contents over clean existing clone (preserve .git), run npm run check, inspect git diff, commit and push main. Do not run update.bat for this already-numbered release. GitHub Pages main / root unchanged.

## Release gates still open
Browser/iPhone regression, CSP and offline update tests, native build, independent Japanese review, licensing, privacy disclosure, signed content, full transactional storage, music export, ten dedicated dialogue images. Build 20 content, 21 shadowing, 22 music, 23 UX, 24 production remain future work. No claim of App Store readiness.
