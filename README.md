# Christmas Card Studio

**Premium Animated & Personalized Greeting Card Builder**

Christmas Card Studio is a client-side React + TypeScript + Vite web application for designing bespoke, animated holiday greeting cards and exporting them as standalone editable HTML keepsakes, high-resolution PNGs, or print-ready 5×7 PDFs.

---

## Features

- **Luxury Landing Experience**: Editorial hero showcase, live card mockups, curated category links, 4-step workflow guide, and feature highlights.
- **120 Curated Global Holiday Card Templates** across 8 categories (`Luxury`, `Celestial`, `Classic`, `Modern`, `Photo`, `Illustrated`, `Corporate`), powered by 14 distinct layout archetypes, 14 bespoke SVG motifs, and 12 luxury color palettes (including 57 animated **Rising Snowfall** designs inspired by Paris, Vienna, Tokyo, St. Moritz, Lapland, and New York).
- **Full Card Studio Editor**:
  - **Personalization**: Recipient, heading, greeting message, closing footer, sender, year, 5×7 portrait / 7×5 landscape toggle, and template switching without losing customer text.
  - **Typography & Colors**: 7 font families (`Cormorant Garamond`, `Playfair Display`, `Cinzel`, `Great Vibes`, `Lora`, `Montserrat`, `DM Sans`), size, weight, alignment, letter spacing, line height, text & accent color pickers + luxury presets.
  - **Backgrounds & Patterns**: Template defaults, solid colors, luxury gradients, custom image upload, and 5 SVG pattern overlays.
  - **Photo Studio**: Upload, replace, remove, frame shapes (`arch`, `rounded`, `rect`, `circle`), zoom, and horizontal/vertical focal positioning.
  - **CSS Animations & Decorations**: Toggle falling snow, twinkling stars, festoon Christmas lights, hanging ornaments, corner filigree, ambient shimmer, plus global enable/disable, intensity, speed, and `prefers-reduced-motion` support.
  - **State Management**: 40-step Undo/Redo (`Cmd/Ctrl+Z`, `Cmd/Ctrl+Shift+Z`), Reset to defaults, and private browser `localStorage` draft save/restore.
- **Exports**:
  - **Standalone Editable HTML**: Self-contained `.html` file with inline CSS/JS, embedded base64 photo, working live personalization drawer, theme switcher, animation toggle, and "Save Updated HTML Copy" — runs offline without React or a server.
  - **High-Res PNG**: ~300 DPI raster export via `html-to-image`.
  - **Print-Ready PDF**: Exact 5×7 in (portrait) or 7×5 in (landscape) PDF via `jsPDF`.
  - **Print Layout**: Dedicated `@media print` stylesheet hiding all editor UI.

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. TypeScript & lint verification
npm run typecheck
npm run lint

# 4. Build for production
npm run build
```

---

## Project Structure

```text
├── index.html
├── package.json
├── vercel.json
├── public/
│   └── favicon.svg
└── src/
    ├── components/
    │   ├── Header.tsx
    │   ├── LandingPage.tsx
    │   ├── TemplateGallery.tsx
    │   └── editor/
    │       ├── CardEditor.tsx
    │       ├── PersonalizationPanel.tsx
    │       ├── TypographyEditor.tsx
    │       ├── BackgroundEditor.tsx
    │       ├── PhotoUploader.tsx
    │       ├── AnimationControls.tsx
    │       └── ExportPanel.tsx
    ├── data/
    │   └── templates.ts
    ├── hooks/
    │   └── useCardStudio.ts
    ├── styles/
    │   ├── tokens.css
    │   ├── global.css
    │   ├── animations.css
    │   └── print.css
    ├── templates/
    │   ├── CardRenderer.tsx
    │   ├── cardRenderer.css
    │   ├── decorations.tsx
    │   └── patterns.tsx
    ├── types/
    │   └── card.ts
    └── utils/
        ├── exportHtml.ts
        ├── exportMedia.ts
        └── sanitizers.ts
```

---

## Deployment (Vercel)

No environment variables or backend database are required; the application runs 100% client-side.

1. Push the repository to GitHub/GitLab/Bitbucket or import directly in Vercel.
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. `vercel.json` is preconfigured for SPA routing.
