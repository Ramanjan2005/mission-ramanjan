# MISSION RAMANJAN — Interactive Space Exploration Portfolio

**Tagline:** *One Mission. Infinite Possibilities.*

A production-quality, interactive React + TypeScript + Three.js (`@react-three/fiber` & `@react-three/drei`) + GSAP + Tailwind CSS personal portfolio for **Ramanjan Veeri**, inspired by deep-space mission control, scientific telemetry interfaces, and planetary exploration.

## Project Structure

```text
src/
  animations/   # Astrophage-inspired canvas particle field
  assets/       # Verified portrait (ramanjan-portrait.webp)
  components/   # TopNav, RockyCompanion, SectionHeader, CanvasErrorBoundary
  data/         # Editable portfolio configuration files:
                #   profile.ts, skills.ts, projects.ts, archives.ts, rockyDialogue.ts
  hooks/        # useSpaceAudio (Web Audio API), useReducedMotion, useWebGLSupport
  planets/      # Interactive 3D Solar System & ProjectDetailModal
  scenes/       # AwakeningScene, CockpitScene, SpaceshipCockpit3D, PlanetaryExplorationScene
  sections/     # CrewProfileSection, TechnicalSystemsSection, MissionArchivesSection, FinalTransmissionSection
  styles/       # Tailwind CSS & custom HUD utilities
```

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Personalize Before Publishing

- **Contact & Links (`src/data/profile.ts`)**: Update the `github` editable placeholder URL with your real GitHub profile URL.
- **Projects (`src/data/projects.ts`)**: Replace editable placeholder links for `Online Job Portal`, `Smart Business Dashboard`, and `TruthLens` live demo once deployed, or add new projects to `projectMissions`.
- **Resume (`public/Ramanjan_Veeri_Resume.pdf`)**: Replace or update the PDF file anytime while keeping the same filename.
- **Portrait (`src/assets/ramanjan-portrait.webp`)**: Your real portrait is already configured.

## Production Build

```bash
npm run build
```

Generates the optimized production bundle in `dist/`.
