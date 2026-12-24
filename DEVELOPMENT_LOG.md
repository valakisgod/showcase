# SHOWCASE — Development Log

## Development protocol
- Read this log before starting each development session.
- Update this file with every development change, preferably in the same commit or pull request.
- Preserve previous entries. Record dates, changed files, design decisions, tests actually run, blockers and next steps.
- Never report unverified tests or deployments as successful.
- Do not commit credentials or private information.

## 2026-12-24 — Project initialization
- Repository: valakisgod/showcase; default branch: main.
- Repository read/write permissions verified.
- Established this development log at the owner's request.
- Goal: a bilingual interactive portfolio of twelve lightweight website/app/dashboard demos, with a cinematic central showroom.
- Proposed stack: React, TypeScript, Vite, Motion, selective Three.js, local demo data, GitHub Pages.
- Visual direction: obsidian and violet, cinematic entrance, floating elements, responsive layout.
- LIVING ENGINE: adaptive visual effects with Ultra, Balanced and Lite modes; progressive loading, reduced-motion support and mobile performance testing. 60 FPS is a target, not a verified result.
- Roadmap: Foundation → Living Engine → Cinematic Entrance → Showroom → Demo Factory → Performance Lab → Production.
- Tests: none run; documentation only.
- Next: scaffold Foundation, add build/test CI, and verify initial build before proceeding.

## 2026-12-24 — Foundation scaffold
- Added React/TypeScript/Vite scaffold, responsive bilingual placeholder, basic accessibility, relative Pages asset base and CI.
- Files: package.json, index.html, tsconfig.json, vite.config.ts, src/main.tsx, src/App.tsx, src/styles.css, tests/foundation.test.mjs, .github/workflows/ci.yml.
- Tests: two static smoke tests authored; CI execution pending. No runtime or mobile performance verification yet.
- Dependencies pinned directly; lockfile still needed. Motion/Three.js intentionally deferred until visual engine work.
- Next: verify CI, add lockfile, then implement LIVING ENGINE.
