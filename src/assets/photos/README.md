# Personal Photos Drop-in Guide

Place your 2 to 3 personal photos in this folder (`src/assets/photos/`):

- `portrait-hero.jpg` — Slot 1 (Hero Editorial Portrait: sharp vertical/portrait headshot)
- `about-builder.jpg` — Slot 2 (About / Builder Moment: candid, laptop/workspace, or campus mid-shot)
- `highlight-event.jpg` — Slot 3 (Optional: Hackathon / Event / Achievement photo; if omitted, the slot gracefully renders an editorial metrics panel showing `9.9 CGPA` and `620+ LeetCode`)

Then update the photo imports in `src/data/profile.ts` to point to your added files (e.g., `import heroPhoto from '../assets/photos/portrait-hero.jpg'`).
