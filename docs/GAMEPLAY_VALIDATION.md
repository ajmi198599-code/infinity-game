# Gameplay validation — Milestone 01 / P0
The previous build (49b3ed8) passed 16 unit tests and both browser smoke tests in Actions run 48069873032. The full expedition test is newly added and not yet verified at authoring time.
- EVA navigation assist (E, or NAV ASSIST button) moves continuously along local surface tangents toward the active objective. Any movement/look input cancels it. F is still required at each interaction; no stage is set by tests.
- Initial expedition difficulty is tuned for onboarding: drones have bounded patrol ranges and staggered slower damage. Combat remains active; playtest required to validate balance.
- Free-roam launch points the craft outward before acceleration. Land/exit/board/launch and kills are checkpointed immediately.
- The Playwright expedition uses actual keyboard input and map clicks. It records four screenshots and verifies reload, mission completion, and one new sector's land/EVA/board/relaunch cycle.
- Scope limits: software-rendered desktop CI is not real WebGPU, physical mobile, gamepad, all-five-sector coverage, or performance acceptance. Those gates remain open. Production remains unchanged.
