# Release candidate checklist

- Verify latest Foundation CI and download showcase-preview artifact.
- Complete docs/DEVICE_TEST.md on physical devices; record findings.
- Review all 12 bilingual concept demos, keyboard controls, reduced motion and resource budgets.
- Merge PR only after review/approval. Configure Settings > Pages > Source: GitHub Actions. The publish workflow deploys main only, after test/build/budget checks.
- Expected default URL (not verified live): https://valakisgod.github.io/showcase/
- Verify deployed URL, assets, language switching, demo loading and ?debug=1. No backend, payments, real bookings or AI service.
- Rollback: revert problematic main commit and rerun publication.
- Outstanding: reproducible dependency lockfile, physical device results, visual review and live deployment confirmation.
