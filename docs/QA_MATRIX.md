# Milestone 01 / v0.3.1 — release gates
Issue #2; PR #1. Software-renderer CI is a smoke test, not physical device performance evidence.
| Gate | Method | Status |
| --- | --- | --- |
| Dependency lock and build | npm ci, npm run build | Pending CI and committed lock |
| Checkpoint validation/migration | node tests/save.test.js via npm test | Pending CI |
| Forced WebGL2 boot and first frame | Playwright boot.spec.js | Pending CI |
| Scan, pause, resume, reload | Playwright boot.spec.js | Pending CI |
| Full 6-step mission | Actual controls, 3 desktop runs + 1 real touch run | Not run |
| Five sectors, land/EVA/board/relaunch | Actual controls, post-mission | Not run |
| WebGPU and gamepad | Physical devices | Not run |
| 20-minute stability and frame traces | docs/PERFORMANCE.md | Not run |
| Preview and actual captures | Exact SHA, desktop/mobile | Not run |
No production promotion until all gates pass. Record date, SHA, device, browser, renderer and evidence for each run.
