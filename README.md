# احتفل بيه 🎉 (Let's Celebrate)

A premium, cinematic Arabic (RTL) celebration experience that plays out entirely from a single local JSON file — no backend required.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Framer Motion (scene transitions, micro-interactions)
- GSAP (cinematic intro text choreography)
- Three.js — **lazy-loaded**, only downloaded when the fireworks finale scene mounts
- canvas-confetti

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build (runs tsc -b, then vite build)
npm run preview   # serve the production build locally
npm run lint       # oxlint
```

## Content — single source of truth

All content lives in [`public/celebration.json`](./public/celebration.json) — edit that file to personalize the experience (name, event type, message, background music URL, photo URLs, and optional video URLs). No code changes needed, and there is no other copy of this data anywhere in the project.

```json
{
  "personName": "جدو",
  "eventType": "عيد ميلاد",
  "eventDate": "",
  "message": "...",
  "music": "https://...mp3",
  "photos": ["https://...jpg", "..."],
  "videos": ["https://...mp4"]
}
```

- `videos` is optional. If it's omitted or empty, the video section is skipped automatically — nothing else needs to change.
- Broken photo or video URLs are skipped automatically — the experience never stalls.
- `eventDate` is currently unused by the UI (age display was removed); it's kept in the data shape only in case it's needed later.

## Experience flow

1. **Loading screen** — elegant preload while `celebration.json` is fetched.
2. **Cinematic intro** — GSAP-choreographed lines building anticipation.
3. **Gift box** — tap to open; triggers confetti and starts the background music (a real user gesture, so autoplay policies are respected).
4. **Name reveal** — the person's name in a glowing script font. No age is calculated or shown.
5. **Photo slideshow** — photos are shown in shuffled groups of 3, each group rendered in a randomly chosen premium layout (collage / triangle / overlapping polaroids / left-large-plus-two / horizontal). Photos are never fullscreen or cropped — each frame adapts to that photo's real aspect ratio via `object-fit: contain` — and are set in gold/glass frames with volumetric glow, floating motion, and desktop mouse parallax. The animated ambient background stays visible throughout.
6. **Video memories** *(only if `videos` is non-empty)* — the same premium gold/glass framing, one video at a time, auto-advancing on end.
7. **Typewriter message** — the personal message types out character by character, line breaks preserved.
8. **Fireworks finale** — a lazy-loaded Three.js particle system.
9. **Replay + Share** — restart the whole experience, or share/copy the link.

## Design

- Premium light theme: white, cream, beige, champagne, and soft gold — no dark backgrounds.
- Full Arabic (Egyptian dialect) UI, right-to-left layout (`dir="rtl"`).
- Arabic-capable typography: Amiri (display), Aref Ruqaa (script), Markazi Text (serif), Cairo (UI).

## Notes

- The Three.js fireworks module is dynamically `import()`-ed (see `src/App.tsx`), so its ~500KB is only fetched right before the finale scene, never on initial load.
- Reduced-motion preferences are respected for the ambient particle field and global CSS transitions.
