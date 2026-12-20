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

3. **AI Typography, Crushed Headings & Micro-Label Clichés**
   - Do not combine `Instrument Serif Italic` with `IBM Plex Mono` and `01 / ALL-CAPS TRACKED` micro-eyebrows to fake an "editorial" look.
   - Avoid heavy, tightly crushed headlines (`font-extrabold` + `-0.03em` negative tracking + `leading-[1.1]` + thick 4px underlines across wrapped lines). Prefer calm `font-bold` (700), comfortable tracking (`-0.01em`), airy line-height (`1.24–1.3`), and generous `1.7–1.8` body line-height.
   - Avoid putting boxed borders around every section eyebrow label; use clean minimal uppercase eyebrow text with whitespace above the heading.

4. **Over-Styled Badges, Sparkle Icons & Nested Card Soup**
   - Avoid neon purple/cyan gradients, rainbow gradient headlines, `Sparkles` icon clichés on badges, heavy glow shadows, and oversized dark pill badges (`PALING DIMINATI` / `MOST POPULAR`) floating aggressively over tables or PDF rows.
   - Never stack bordered boxes inside bordered boxes inside bordered cards (e.g., 5–6 nested dark cards inside a hero feature box). Use generous padding (`p-7`/`p-8`), calm whitespace, and subtle 1px hairline dividers (`border-b`) instead.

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
