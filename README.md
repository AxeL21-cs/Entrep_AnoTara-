# Ano Tara?

Ano Tara? is a polished mobile-first food discovery app concept for students and visitors around the University of Santo Tomas area. On desktop it runs inside a centered smartphone preview frame; on mobile it becomes a full-screen web app.

## Run Locally

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Included Features

- React, TypeScript, Tailwind CSS, Framer Motion, and local mock data.
- Splash, Home, Smart Suggestions, Directory, Map / Heat Map, Bookmarks, and Restaurant Profile screens.
- Recommendation scoring using cuisine, budget, crowd level, area, services, size, and bookmarks.
- Local bookmark state and local-only crowd simulation through the "I'm here" button.
- Animated bottom navigation, cards, filter sheet, bookmark feedback, screen transitions, result reveals, and pulsing heat map markers.
- UST-inspired gold, black, cream, and warm neutral visual system.

## Mock Heat Map

The map is an illustrated, code-native mock of the UST area. Restaurant pins use local `mapX` and `mapY` values from `0` to `100`, and pin colors come from the restaurant's mock crowd level:

- Low: calm
- Moderate: manageable
- High: expect lines
- Very High: avoid if in a rush

The user pointer is centered near UST and gently pulses. Crowd data is explicitly mock/local for this MVP.

## Converting To A Mobile App

To turn this into a mobile app with Capacitor later:

1. Install Capacitor: `npm install @capacitor/core @capacitor/cli`.
2. Initialize: `npx cap init`.
3. Build the web app: `npm run build`.
4. Add a platform: `npx cap add ios` or `npx cap add android`.
5. Sync web assets: `npx cap sync`.
6. Replace browser-only polish with native safe-area handling and device testing.

## Adding Real Check-ins Later

Supabase or Firebase can replace the local state with real restaurant and crowd updates:

- Store restaurants, menu items, check-ins, and user bookmarks in database tables/collections.
- Save crowd check-ins with restaurant ID, timestamp, optional coarse location, and crowd vote.
- Use server rules or row-level security so users can only update allowed records.
- Aggregate recent check-ins into crowd scores on a schedule or through database functions.
- Keep the current local mock data as seed data for development and demos.
