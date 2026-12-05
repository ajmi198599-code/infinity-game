# INFINITY — First Contact
Git-backed reconstruction of the v0.2 flight and surface expedition. The previous deployed build remains separately available at https://infinity-first-contact.vercel.app. Small files were recovered directly from its Vercel source export; larger files were reconstructed from the development transcript because the export was truncated. This is a new source baseline, not a byte-for-byte archive of v0.2.

## Development
Node.js 22+, npm install, npm test, npm run dev, npm run build.
Three.js WebGPURenderer with WebGL2 fallback. Procedural cube-sphere terrain, fixed-step flight, camera-relative coordinates, original procedural models, contextual actions, keyboard/gamepad/touch, local saves and six-step expedition.
No account secrets, proprietary third-party art, or private environment variables.

## Release gate
Numerical and mission unit tests are not a browser playtest. Verify boot, a complete mission, pause/resume, save reload, desktop controls, mobile controls and representative GPU frame times before replacing the existing release. Visual quality remains preliminary.
