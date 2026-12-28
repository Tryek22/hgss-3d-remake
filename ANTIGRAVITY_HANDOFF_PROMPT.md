# Antigravity Handoff Prompt — Pokémon HeartGold Legends (Three.js + Vite + TypeScript)

## Role & Standing Rules (MUST Follow)
You are continuing development on **Pokémon HeartGold Legends**, an existing modular 3D browser game built with **Vite 6 + TypeScript + Three.js (`^0.174.0`)**.

- **NEVER rewrite the game from scratch.** Only make targeted, modular edits inside the existing `src/` architecture and preserve all working systems.
- **Visual Quality Bar:** Realistic PBR lighting, photographic sky IBL, multi-part 3D architecture, smooth meshes, expressive faces/eyes, and real `.glb` 3D models. **NO blocky/pixelated primitive shapes or faceless characters.**
- **Verify Every Change:** After editing, run `npx tsc --noEmit && npm run build` (and `npm run build:single` if single-file export is needed). Never leave broken TypeScript or runtime errors.
- **Mobile Support Required:** Keep all touch controls, responsive CSS (`<= 900px`), `viewport-fit=cover`, and virtual thumbstick/camera drag working.

---

## Game Vision & Core Pillars
1. **Exploration (*Pokémon Legends: Arceus*):**
   - Seamless 3rd-person open-zone movement, sprint, dodge-roll, tall-grass stealth crouch, free orbit camera, and real-time Pokéball aiming/throwing.
2. **Real-Time Combat (*Pokémon Legends: Z-A*):**
   - Trainer moves freely while active partner Pokémon follows and repositions.
   - Target lock-on, 4 **Speed-scaled cooldown moves** (no PP), close-range lunges vs. long-range projectiles, telegraphed AoE dodging, and type-effectiveness indicators.
3. **Story & World (*Pokémon HeartGold*):**
   - Johto progression: **New Bark Town** → Prof. Elm's Lab → Choose starter (**Cyndaquil**, **Totodile**, **Chikorita**) → **Route 29** → Rival Silver encounter → expandable to **Cherrygrove City**, **Violet City**, and **Kanto**.

---

## Current Project Architecture (Already Built)
```text
pokemon-hg-legends/
├── docs/DESIGN_BRIEF.md
├── generate-manifest.py          # Scans public/assets/models/*.glb -> public/models/manifest.json
├── index.html
├── package.json                  # dev: vite --port 5188 | build | build:single
├── tsconfig.json
├── vite.config.ts
├── public/assets/models/         # <-- DROP ALL USER .GLB FILES HERE
├── public/assets/textures/
└── src/
    ├── main.ts                   # Entry point & wiring
    ├── styles.css                # HUD + mobile responsive layout
    ├── core/
    │   ├── Engine.ts             # HalfFloatType MSAA EffectComposer, selective HDR UnrealBloomPass (1.08), OutputPass, vignette, rim fill
    │   ├── EventBus.ts           # Decoupled events
    │   └── InputManager.ts       # Keyboard/mouse + mobile virtual joystick, auto-sprint (>88%), camera drag zone, touch buttons
    ├── assets/
    │   ├── ModelRegistry.ts      # GLTFLoader + SkeletonUtils.clone + AnimationMixer + IndexedDB persistence + manifest auto-loader
    │   ├── WorldPropModels.ts    # Loads & normalizes CC0 Poly Haven photogrammetric props
    │   ├── ShaderUtils.ts        # NaN-safe Fresnel rim shading (onBeforeCompile) + radial contact shadows
    │   ├── TextureLibrary.ts     # Loads PBR diffuse + normal pairs & sky IBL
    │   ├── CharacterBuilder.ts   # Procedural fallback trainer/NPCs
    │   ├── PokemonBuilder.ts     # Procedural fallback Pokémon
    │   ├── models/               # Bundled CC0 Poly Haven .glb props: barrel, bench, crate, fern, street_lamp
    │   └── pbr/                  # sky.jpg + diff/nor pairs: grass, dirt, roof, wood, rock, plaster
    ├── world/
    │   ├── Heightmap.ts
    │   └── JohtoWorld.ts         # Custom GLSL animated ocean shader, gabled buildings, wind-sway tall grass (2,250 blades), New Bark Town + Route 29
    ├── entities/
    │   ├── TrainerController.ts
    │   ├── PartnerPokemon.ts     # Supports embedded AnimationMixer clips from loaded .glb
    │   ├── WildPokemon.ts        # Supports embedded AnimationMixer clips from loaded .glb
    │   └── PokeballProjectile.ts
    ├── battle/PokemonData.ts
    ├── vfx/VfxManager.ts         # Multi-phase elemental 3D VFX (Water beam, spinning Grass Razor Leaves, Flying vortex, HDR Fire bolt, impact pillars, pooled PointLights)
    ├── story/StoryManager.ts
    ├── audio/SoundEngine.ts
    └── ui/HudManager.ts          # HUD, mobile buttons, drag-and-drop & Folder Picker .glb loader UI
```

---

## Your Immediate Tasks (In Priority Order)
1. **Integrate all user-provided `.glb` models** located in `public/assets/models/`:
   - Run `python3 generate-manifest.py` to generate `public/models/manifest.json`.
   - Inspect every `.glb`'s filename, scale, forward axis (`+Z` vs `-Z`), bounding box, pivot/ground alignment (`min.y = 0`), material roughness/metalness, and embedded animation clip names.
   - Update `src/assets/ModelRegistry.ts` (and `guessKeyFromFilename` / `KNOWN_KEYS`) if any filenames use Pokédex numbers, prefixes, or additional species.
   - Fix any facing-direction offsets, scale discrepancies, dark/metallic PBR bugs, or missing shadows on loaded `.glb`s.
   - Wire embedded `AnimationClip`s properly in `PartnerPokemon.ts`, `WildPokemon.ts`, and `TrainerController.ts` (idle, walk/run, attack, hit, faint) with smooth crossfades via `AnimationMixer`.
   - Replace procedural fallback buildings/trees/props in `JohtoWorld.ts` with any environment `.glb` assets the user provided, keeping collision bounds accurate.
2. **Verify locally with live testing:**
   - Run `npx tsc --noEmit` and `npm run build`.
   - Start `npm run dev -- --host` (port `5188`) and verify zero console/WebGL/shader errors, proper FPS, clean lighting/bloom, working mobile touch controls, and accurate ground placement.
3. **Next Feature Expansions (after models are verified working):**
   - **Cherrygrove City** + interactive **Poké Center** healing.
   - Expanded **Johto Pokémon roster** + **Mega Evolution** gauge in real-time combat.
   - **Save/Load system** (`localStorage` / `IndexedDB`) for player position, party, HP, story flags, and caught Pokémon.
   - Branching dialogue for **Prof. Elm** & **Rival Silver** + adaptive exploration/battle audio.
   - Prepare clean production build (`npm run build` / `dist/`) for **GitHub Pages** or **Vercel** deployment.
