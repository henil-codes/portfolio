---
title: "Wreckfield"
pitch: "My first game: a daily multiplayer space puzzle on Reddit where every crashed ship becomes debris that bends the next player's path."
kind: featured
order: 2
tech: ["TypeScript", "React 19", "Hono", "Redis", "Reddit Devvit", "Vite"]
highlights:
  - "Deterministic physics shared by client and server (fixed 1/120 s timestep, semi-implicit Euler), so a launch plays out the same everywhere."
  - "Server-authoritative: the client sends only a launch vector; the server simulates, enforces the 3-launch limit atomically and scores it."
  - "Fully automated days: a new post is pinned at 00:00 UTC, and each field is checked by simulated bot players before it goes live."
live: "https://www.reddit.com/r/WreckfieldGame/"
liveLabel: "Play on Reddit"
repo: "https://github.com/henil-codes/wreckfield"
---
