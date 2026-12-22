# Monochrome 3D Particle Resume Portfolio

An interactive dark monochrome resume portfolio inspired by `andreysol.in`, built with **React 19**, **Vite**, **TypeScript**, and a custom **Three.js / GLSL WebGL particle engine**.

## Key Features
- **Interactive 3D Point Cloud**: 8,200 GPU-rendered particles smoothly morph into a unique 3D sculpture at every career stop (`portrait`, `ribbon`, `lattice`, `crystal`, `sphere`, `helix`), with drag-to-orbit rotation, subtle auto-drift, and real-time cursor repulsion.
- **Bottom-Anchored Timeline Navigation**: Click stops, use `←` / `→` arrow keys, or scroll vertically to move between chapters.
- **Selected Work & Case Study Drawer**: Filter projects by category (`PRODUCT`, `SYSTEMS`, `WEBGL`). Hovering a row morphs the background 3D sculpture.
- **Interactive CV & Print-to-PDF**: Clean Swiss-grid `About` page with one-click email copy and a dedicated black-on-white `@media print` resume stylesheet.
- **Photography & Studies Archive**: Monochrome gallery grid with keyboard-navigable fullscreen Lightbox.

## Customize With Your Own Details
Edit **one file**: [`src/data/resume.ts`](./src/data/resume.ts).

- **Name, bio, email & social links**: Update `profile`.
- **Career timeline stops**: Update `timeline`.
- **Projects / case studies**: Update `projects`.
- **Skills, education & awards**: Update `skills`, `education`, and `awards`.
- **Optional real 3D portrait photo**: Place a high-contrast portrait image at `public/portrait.jpg` and uncomment `portraitUrl: '/portrait.jpg'` in `src/data/resume.ts`.
- **Optional real gallery photos**: Place images in `public/gallery/` and set `imageUrl: '/gallery/your-photo.jpg'` on any entry in `gallery`.

Also update the `<title>` in `index.html`.

## Run Locally
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
npm run preview
```
