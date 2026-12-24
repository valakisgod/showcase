# Release candidate checklist

- Verify latest Foundation CI and download showcase-preview artifact.
- Complete docs/DEVICE_TEST.md on physical devices; record findings.
- Review all 12 bilingual concept demos, keyboard controls, reduced motion and resource budgets.
- Merge PR only after review/approval. Configure Settings > Pages > Source: GitHub Actions. The publish workflow deploys main only, after test/build/budget checks.
- Expected default URL (not verified live): https://valakisgod.github.io/showcase/
- Verify deployed URL, assets, language switching, demo loading and ?debug=1. No backend, payments, real bookings or AI service.
- Rollback: revert problematic main commit and rerun publication.
- Outstanding: reproducible dependency lockfile, physical device results, visual review and live deployment confirmation.

## RC-02 / VOID EXPERIENCE

All twelve demos redesigned. CI #104 on bf37e9d passed 19/19 tests, build, budgets and artifact upload. Measured entry gzip 70,893 bytes; total JS/CSS gzip 108,176 bytes; visual assets raw 8,492 bytes; largest visual 757 bytes; preview ZIP upload 118,226 bytes. These are build metrics, not network or FPS measurements. Final release metadata commit requires CI again. Preview approval and physical/browser checks remain outstanding. Dependency lockfile remains outstanding; npm install is not fully reproducible. Main remains RC-01 until approved merge.

## RC-03 Design Lab acceptance
- Verify all six filters and 24 images, both languages, mobile widths 320/360/390px, keyboard modal navigation, Escape, zoom, focus restoration and manual brief copying.
- Confirm switching to Live Experience retains all 12 demos.
- Verify CI asset budget and build. Physical device and browser checks, artwork localization and dependency lockfile remain outstanding.
- No real order submission; do not advertise as a connected ordering service.
