# Performance protocol
Record SHA, device/CPU/GPU, RAM, OS/browser, resolution, graphics tier and backend. Use a 20-minute route including orbit, landing, EVA and combat. Capture browser performance trace, median/p95 frame intervals, peak memory and terrain tile count. Desktop 1080p median <=16.7ms / p95 <=33.3ms; mobile low median <=33.3ms / p95 <=50ms. Zero crashes or progression blockers. Software CI does not count toward device targets. No measured results yet.

## In-game telemetry
Pause → Export performance report. Records actual active rendered-frame intervals (not the clamped simulation delta), median/p95, sample count, observed duration, backend, graphics tier, viewport and pixel ratio. Ring retains up to 72,000 recent frames (approximately 20 minutes at 60 FPS); reports are device-specific and are not GPU-only timings. Restart clears samples. Attach exact commit SHA and physical hardware manually. No measured device results yet.
