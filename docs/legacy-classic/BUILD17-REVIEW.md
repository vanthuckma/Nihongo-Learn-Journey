# Build 17 - review and deployment

Baseline: Build 16 ZIP. No content IDs or schema changed. Fixed recording cleanup on navigation, stale recording callbacks, speech cancellation, malformed routes, safe update activation, content fingerprint and release checks. Added speech cancellation regression test. Existing content/store checks pass. Browser test blocked by environment policy; Windows PowerShell release script and iOS not tested. Ten dialogs still use category images. Japanese and licensing audit remains pending; not a commercial release.

## Deploy to existing GitHub Pages (Windows)
1. Export learning backup on existing app. Keep the old source ZIP.
2. Clone existing repository: `git clone https://github.com/vanthuckma/Nihongo-Learn.git` then `cd Nihongo-Learn`.
3. Check `git status` and `git log -1`. If remote build is newer than 16, merge changes manually rather than overwriting them.
4. Extract this ZIP elsewhere. Copy contents of its inner folder into the clone, including `.github`, `.nojekyll`, `www`, root index.html and scripts. Do not replace `.git` or delete unrelated files.
5. Run `npm run check` (Node LTS required). Preview with `python -m http.server 8080` from repo root, open http://localhost:8080/www/#/home.
6. `git diff --stat`, `git status`, `git add -A`, `git diff --cached --stat`, `git commit -m "Build 17: stability fixes"`, `git push origin main`. No force push. Build 17 already assigned; do not run update.bat for this first deployment.
7. GitHub Settings > Pages > Deploy from a branch > main > /(root). Wait for successful Pages deployment. Open https://vanthuckma.github.io/Nihongo-Learn/www/#/home. Check version.json and app build in admin settings. Confirm update banner and verify existing progress. Do not clear site data.
8. For later releases use update.bat from the clone, after reviewing changes. It requires Node and main up to date with origin. If release fails, inspect git status and version files before retrying.

## Acceptance before release
Test on iPhone Safari and installed PWA: offline reload, interrupted update, two tabs, recording permission denied, leave page while recording, auto playback stop, backup/restore, SRS history and custom data. Test old build to new build. No source rewrite or new content added in this stability release.
