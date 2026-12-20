---
name: commercial-motion-reels
description: >-
  Studio-grade production workflow for creating vertical 9:16 Instagram Reels, TikTok, and YouTube Shorts commercial motion videos with Remotion. Covers beat-synced timing (120 BPM @ 60fps), Instagram Reels safe zones, kinetic typography, real live-site device showcases, upbeat commercial BGM/SFX synthesis, anti-AI-slop visual restraint, and keyframe QA inspection. Use whenever creating, updating, or rendering promotional Reels or motion graphics videos.
---

# Commercial Motion & Instagram Reels Production Skill

Use this skill alongside `anti-ai-slop` whenever building or updating promotional videos in `video-ads/` (Remotion).

## 1. Format & Instagram Reels Safe Zone (`1080×1920 @ 60fps`)

Always keep critical text, logos, prices, and CTAs strictly inside the Instagram Reels safe zone:
- **Top Safe Margin:** `>= 230px` (avoids Reels camera icon & status bar)
- **Bottom Safe Margin:** `>= 330px` (avoids Reels username, caption, audio pill, and nav bar)
- **Right Safe Margin:** `>= 135px` on lower half (avoids Like / Comment / Share / More action stack)
- **Left Safe Margin:** `>= 72px`

## 2. Beat-Synced Pacing (120 BPM @ 60fps)

Lock animation timing to exact musical beats so motion feels like a human-edited commercial:
- **120 BPM @ 60fps:** `1 beat = 30 frames (0.5s)`, `1 bar = 120 frames (2.0s)`.
- Land major scene transitions, hero reveals, and price punches on **bar downbeats** (`0, 120, 240, 360...`).
- Keep hooks fast (`2–3 seconds`): deliver a bold, scannable value hook before frame 180.
- Use smooth physical spring curves (`damping: 18–24, stiffness: 160–220`) and crisp cubic eases—never linear sliding or bouncy cartoon springs.

## 3. Anti-AI-Slop Motion Rules

- **No robotic TTS voices.** Tell the story through clean kinetic typography, real product/website visuals, and beat-synced pacing.
- **No AI typography clichés.** Use `Plus Jakarta Sans` (700/800) + `Inter` (400/500/600). Never use `Instrument Serif Italic` + `IBM Plex Mono` + `01 / ALL-CAPS` micro-tags.
- **No background dot grids or pulsing status dots.** Use crisp alternating Light (`#F7FAFD` / `#FFFFFF`) and Brand Navy (`#0B2249`) canvases with smooth directional wipes or scale transitions.
- **Show real work, not fake wireframes.** Capture fresh screenshots of the live/built website and animate realistic scroll, perspective tilt, and subtle glass reflections inside clean device frames (no fake macOS traffic-light dots).

## 4. Audio Engineering

- Pair the video with an upbeat, warm commercial groove (chords + pluck + tight rhythm + subtle sidechain + clean rises into key drops), mastered at comfortable headroom (`-14 to -16 LUFS` feel, never clipping).
- Layer subtle, soft SFX (`whoosh`, `pop`, `chime`) strictly aligned to motion accents, fading music smoothly in (first 0.3s) and out (last 0.8s).

## 5. Mandatory Verification Before Delivery

1. Run TypeScript check (`npx tsc --noEmit`) inside `video-ads/`.
2. Render the MP4 (`npx remotion render <CompositionId> out/<filename>.mp4`) and a high-res Reels Cover (`npx remotion still ...`).
3. Extract 6–8 keyframes across every scene into a contact sheet and visually inspect them to verify:
   - Zero text overlap or clipping inside the IG Reels safe zone.
   - Zero typos, outdated prices, or removed services.
   - Clean visual rhythm and legible typography on phone screens.
