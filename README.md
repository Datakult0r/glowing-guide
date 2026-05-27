# Kesey Signal Terminal

A single-page React + Vite recreation of the Kesey Signal terminal-style landing page, built as a retro-futuristic 2Advanced-inspired field station.

## Stack

- React 18
- Vite
- TypeScript
- Tailwind CSS dependency and config
- Framer Motion
- lucide-react

## Run Locally

```bash
npm install
npm run dev
```

If `npm` is not on PATH in this Windows shell, use the local Node install directly:

```powershell
& 'C:\Program Files\nodejs\npm.cmd' run dev
```

## Build

```bash
npm run build
```

## Optional Audio

The UI includes a stateful SOUND toggle. No audio is required. If you later add `public/ambient.mp3`, it can be wired into the existing toggle without changing the layout.
