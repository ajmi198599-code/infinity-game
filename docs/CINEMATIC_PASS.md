# Cinematic pass — implementation notes
Original procedural assets: regolith microdetail texture, metallic armor detailing, engine exhaust, suit details, landing-pad markings and station roof details; instanced detail meshes, cooler fill light, refined HUD and safe-area layout. No external asset licensing dependencies. This is a visual upgrade, not a claim of AAA or PS5 quality.
Collision: swept terrain contact on near-surface fixed steps, bounded sphere approximations for station structures on EVA and camera, safe escape from existing overlap. Not a full physics engine; no mesh-level collision for every prop. Recoverable renderer/simulation failure stops repeated frames and offers WebGL2 reload.
Validation: full prior expedition passed; new collision unit tests and portrait/landscape touch HUD tests added. Full E2E rerun and physical GPU review required. No measured FPS or screenshot acceptance yet.

Follow-up: station collision also applies to near-surface spacecraft with impact feedback, chase camera avoids station bounds, and solar halo plus corrected exhaust direction improve the cinematic presentation. Collision proxies are conservative spheres, not exact hull meshes.
