# Milestone 01 / v0.3.1 — release gates
Issue #2; PR #1. Software-renderer CI is a smoke test, not physical device performance evidence.
| Gate | Method | Status |
| --- | --- | --- |
| Dependency lock and build | npm ci, npm run build | Lock committed; npm ci rerun pending |
| Checkpoint validation/migration | node tests/save.test.js via npm test | 16/16 unit tests passed in run 48069691273 |
| Forced WebGL2 boot and first frame | Playwright boot.spec.js | Blocked on ubuntu-latest browser install; pinned Ubuntu 24.04 rerun pending |
| Scan, pause, resume, reload | Playwright boot.spec.js | Pending CI |
| Full 6-step mission | Actual controls, 3 desktop runs + 1 real touch run | Not run |
| Five sectors, land/EVA/board/relaunch | Actual controls, post-mission | Not run |
| WebGPU and gamepad | Physical devices | Not run |
| 20-minute stability and frame traces | docs/PERFORMANCE.md | Not run |
| Preview and actual captures | Exact SHA, desktop/mobile | Not run |
No production promotion until all gates pass. Record date, SHA, device, browser, renderer and evidence for each run.

Evidence: https://github.com/ajmi198599-code/infinity-game/actions/runs/48069691273 — 16/16 unit tests, successful Vite build; browser install failed on Ubuntu 26.04. No browser test executed in that run.
