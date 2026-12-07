# ✦ Cuddly — a Grok-style bot site built with `open-bot-avatar`

A Grok-inspired AI chat experience (dark sidebar + thread + composer) where the
assistant is a **live `open-bot-avatar`** — one SVG silhouette with implied 3D
volume, blinking, gaze tracking, 6 states, 2 moods, and 3 materials.

## Quick start

```sh
npm install          # installs open-bot-avatar + react + vite
npm run dev          # → http://localhost:5173
npm run build        # production build → dist/
```

## What's inside

| Area | Details |
| --- | --- |
| 💬 Chat | Grok-style UI: sidebar with searchable/renameable/deleteable chats (localStorage), streaming replies, markdown (code blocks + copy, tables, lists, quotes), suggestion cards, Think / DeepSearch toggles, model picker, stop button |
| 🤖 Live avatar | `mountAvatar` hero + mini reactor; cycles `thinking → working → done → idle` as it answers, follows your pointer |
| 🎛 Avatar Studio | Drawer to swap character (7 built-ins), body/eye colors, state, mood, material (`flat` / `fluffy` / `glass`), depth, gaze — with a copy-paste embed snippet |
| 🖼 Static avatars | Chat bubbles use `renderAvatarSvg` (one SVG, no animation loop) |
| 🌓 Themes | Dark (default) + light, responsive/mobile layout |

## `open-bot-avatar` API surface used

- `getExample(id)` / `examples` — built-in definitions (`chat`, `mug`, `sprout`, …)
- `mountAvatar(el, opts)` + `avatar.update()` / `avatar.destroy()` — live canvas avatars (`src/components/BotAvatar.jsx`)
- `renderAvatarSvg(def, opts)` — static bubble avatars
- `fluffy` / `glass` materials from `open-bot-avatar/materials/*`
- States: `idle`, `thinking`, `working`, `waiting`, `blocked`, `done` · Moods: `neutral`, `happy`

## Demo brain

`src/lib/brain.js` is a client-side scripted responder (no API key needed) with a
Grok-like voice. Try: *"explain quantum computing"*, *"haiku about robots"*,
*"debounce function"*, *"how does my avatar work?"*, *"tell me a joke"*.
Swap `streamReply()` for a real LLM stream to go production.
