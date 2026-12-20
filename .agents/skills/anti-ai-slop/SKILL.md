---
name: anti-ai-slop
description: >-
  Enforces clean, human-crafted visual design and eliminates generic AI-generated UI clichés ("AI slop") across websites, Next.js components, PDFs, social media graphics, and videos. Always load and apply this skill whenever creating, editing, or reviewing UI layouts, CSS/Tailwind styling, landing pages, PDF documents, Instagram assets, or motion graphics in this workspace.
---

# Anti-AI-Slop Design Standard

Use this skill to keep every visual output—web UI, print PDFs, social media graphics, and videos—looking deliberately crafted by a senior human designer rather than generated from generic AI templates.

## Banned Visual Clichés (Never Use)

1. **Background Dot Grids & Tech Wallpapers**
   - Never add dotted matrix backgrounds (`radial-gradient(... 1px, transparent 1px)`), subtle cyber-grids, circuit patterns, or decorative starfields behind sections, hero banners, splash loaders, or social slides.
   - Use clean solid surfaces, gentle tonal separation, or restrained lighting gradients instead.

2. **Blinking Status Dots & Fake Terminal Chrome**
   - Never add pulsing/blinking dots (`animate-pulse`, `animate-ping`) inside eyebrow pills (e.g., `• OPEN FOR PROJECTS`, `• Production Ready`, `• LIVE`).
   - Never place tiny decorative colored circles (`w-2 h-2 rounded-full`) as bullet substitutes before text rows or footer labels; use clean typography spacing or crisp semantic icons (e.g., Lucide icons) only when they genuinely help scanning.
   - Never put fake macOS three-dot window buttons (`○ ○ ○`) or pseudo-terminal filenames (`app-engine.v1`) on cards that are not actual code editors or terminals.

3. **AI Typography & Micro-Label Clichés**
   - Do not combine `Instrument Serif Italic` with `IBM Plex Mono` and `01 / ALL-CAPS TRACKED` micro-eyebrows to fake an "editorial" look.
   - Use a cohesive, readable sans-serif family (`Plus Jakarta Sans` for headings, `Inter` for body) with clear size/weight hierarchy and natural casing.

4. **Over-Styled Badges, Neon Glows & Card Soup**
   - Avoid neon purple/cyan gradients, rainbow gradient headlines, heavy glow shadows, and oversized dark pill badges (`PALING DIMINATI` / `MOST POPULAR`) floating aggressively over pricing tables or PDF rows.
   - Avoid nesting bordered cards inside bordered cards inside bordered cards. Prefer clean whitespace, subtle 1px hairline dividers, and consistent grid alignment.

5. **Hollow AI Buzzwords & Generic Filler Copy**
   - Replace gimmicky engineering jargon (e.g., `Automated Direct WhatsApp Engine`, `Zero Server Overhead`, `taktis-engine.v1`) with plain, specific, trustworthy language that real clients immediately understand.

6. **Wrong-Medium Shortcuts**
   - **PDFs:** Format as authentic corporate print documents (letterhead, structured tables, clean margins)—never screenshots of dark web cards.
   - **Social Media Graphics:** Design native studio posters for the platform aspect ratio—never cropped website screenshots.
   - **Videos/Reels:** Never use robotic AI TTS voices; use clean visual pacing, crisp typography, and purposeful motion.

## Human Studio Craft Checklist

Before finalizing any visual or UI task, verify all of the following:

- [ ] Zero background dot-grid patterns (`radial-gradient(... 1px, transparent 1px)`) remain in CSS/JSX.
- [ ] Zero pulsing decorative status dots (`animate-pulse` / `animate-ping`) or fake macOS window dots remain.
- [ ] Typography is calm, legible, and restrained (consistent weights, no oversized badges or gimmick monospace labels).
- [ ] Copy reads like a real studio talking directly to business owners, not AI-generated buzzwords.
- [ ] Build passes cleanly (`npm run build`) and rendered pages/images are visually checked for spacing, contrast, and zero overlap.
