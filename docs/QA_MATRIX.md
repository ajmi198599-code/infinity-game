# Milestone 01 / v0.3.1 — release gates
Issue #2; PR #1. Software-renderer CI is a smoke test, not physical device performance evidence.
| Gate | Method | Status |
| --- | --- | --- |
| Dependency lock and build | npm ci, npm run build | PASS — run 48069873032 |
| Checkpoint validation/migration | node tests/save.test.js via npm test | 16/16 unit tests passed in run 48069691273 |
| Forced WebGL2 boot and first frame | Playwright boot.spec.js | PASS — forced WebGL2, run 48069873032 |
| Scan, pause, resume, reload | Playwright boot.spec.js | PASS — run 48069873032 |
| Full 6-step mission | Actual keyboard controls and EVA assist; 3 desktop runs + 1 real touch run required | PASS — full player-driven expedition in run 48071033714 (software-rendered Chromium); physical repeat runs pending |
| Five sectors, land/EVA/board/relaunch | Actual controls, post-mission | PASS — Obsidian Basin E2E in run 48071033714; remaining sectors/physical tests pending |
| WebGPU and gamepad | Physical devices | Not run |
| 20-minute stability and frame traces | docs/PERFORMANCE.md | Not run |
| Preview and actual captures | Exact SHA, desktop/mobile | Not run |
No production promotion until all gates pass. Record date, SHA, device, browser, renderer and evidence for each run.

Evidence: https://github.com/ajmi198599-code/infinity-game/actions/runs/48069691273 — 16/16 unit tests, successful Vite build; browser install failed on Ubuntu 26.04. No browser test executed in that run.

Run 48069873032: 16/16 unit tests and 2/2 browser smoke tests passed. https://github.com/ajmi198599-code/infinity-game/actions/runs/48069873032

Run 48071033714: 19/19 unit tests, 3/3 browser tests including full expedition and Obsidian Basin. https://github.com/ajmi198599-code/infinity-game/actions/runs/48071033714
Cinematic pass: collision regression, responsive HUD geometry and full expedition rerun pending CI. Real-device visual review remains mandatory.

Run 48074748949 (69e03fd): 22/22 unit tests, 4/5 browser tests; both touch-layout tests passed. Expedition failed at EVA navigation (125 m remaining). Added obstacle-aware route planner, no relaxation of collision boundaries. New full regression pending.

Asset pipeline pass: original deterministic binary GLB spacecraft with two LOD meshes and PBR materials, runtime loader with procedural fallback, asset validation and browser loading tests. Earlier navigation regression remains pending final CI. No physical GPU or artist acceptance yet.

Run 48144093000: 27/27 unit tests and 5/5 browser tests passed, including obstacle-aware full expedition and both mobile layouts. https://github.com/ajmi198599-code/infinity-game/actions/runs/48144093000
EVA asset: binary hierarchical joint suit, movement driven by real distance, new asset/animation unit tests and browser load/fallback checks; regression for new SHA pending.
