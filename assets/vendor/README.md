Third-party code, self-hosted. Each folder keeps its licence next to the file.

- three-r188/three.min.js: three.js r188 (MIT), only the classes the site uses, plus the addons RoundedBoxGeometry, RoomEnvironment, EffectComposer, RenderPass, UnrealBloomPass and OutputPass, ShaderPass (same licence), bundled and minified with esbuild (alias three to build/three.module.js).
- gsap-3.15.1/gsap-scrolltrigger.min.js: GSAP core + ScrollTrigger (GSAP standard no-charge licence), ES module, minified.
- lenis-1.3.32/lenis.min.js: Lenis smooth scroll (MIT), ES module, minified.

Rebuild (from npm pack of the same versions): esbuild <entry> --bundle --format=esm --minify --legal-comments=inline
