# Portfolio hero design

## How the original hero worked

- `HeroVisual` reserved a square portrait stage. Its lazy import mounted only for suitable fine-pointer desktop devices after the idle callback. Reduced motion, narrow screens, low device memory or CPU, save-data, and WebGL failures kept the portrait.
- `HeroScene` maintained one capped-DPR canvas. `CameraMotion` damped pointer and scroll inputs; the latter was clamped to the first viewport of travel. Drei handled floating geometry, with a local Draco wheat asset and instanced decoration.
- Theme state changed the scene materials and lighting. The portrait stayed behind the canvas until the first frame drew. Intersection and page visibility stopped the frame loop when the scene could not be seen.

## Design audit before the change

| Location in the baseline                        | Observation                                                                          |
| ----------------------------------------------- | ------------------------------------------------------------------------------------ |
| `src/components/ui/page-header.tsx:22`          | Several top-level routes opened with the same grid and background glow.              |
| `src/pages/HomePage.tsx:74`                     | Selected work and other sections repeated the same bounded tile rhythm.              |
| `src/components/three/HeroVisual.tsx:19`        | Emoji and styled tiles gave the fallback workspace inconsistent illustration weight. |
| `src/components/portfolio/RecruiterHub.tsx:111` | Two representations of the same email could share a React list key.                  |
| `src/pages/ProjectDetailPage.tsx:284`           | Design concepts shared the outcomes heading used by completed projects.              |

## Tokens

| Token         | Value                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------- |
| Brand colors  | Terracotta `#A73E25` and pine `#18624D` in light; clay `#F59C7B` and mint `#97DBB2` in dark                         |
| Paper and ink | Light paper `#FAF7F0`, surface `#FFFDF8`, ink `#23241E`; dark paper `#1A1C19`, surface `#232621`, ink `#FCF4E4`     |
| Fonts         | Space Grotesk Variable for display; Inter Variable for body; JetBrains Mono restricted to technical labels and code |
| Spacing       | 8, 16, 24, 32, 48 px on the regular scale; section spacing uses viewport-aware clamps                               |
| Radii         | 8 px note, 16 px sheet, 32 px stage                                                                                 |
| Shadows       | Paper has a 2 px contact shadow and a low-opacity 16 px lift; the stage uses a wider 22 px drop                     |
| Motion        | `cubic-bezier(.22,.68,.28,1)` for UI motion with 120/220/360 ms timing; scroll progress uses a linear timeline      |

Read [SAMPLE_DATA_REPORT.md](../SAMPLE_DATA_REPORT.md) for the concepts and the facts to confirm before replacing them.

## Shared grid revision

The current banners reuse the [Magic UI Interactive Grid Pattern](https://magicui.design/docs/components/interactive-grid-pattern). The vendored component includes its upstream MIT license. A decorative, clipped grid responds to fine-pointer movement on every banner while leaving links and form controls clickable. Touch devices and reduced-motion users see a static grid. Home uses the existing portrait. The Skills route still has a separate orbit.
