# Taktis Digital — Video Iklan Remotion

Proyek Remotion terpisah untuk membuat video iklan promosi **Taktis Digital** yang 100% selaras dengan tema Navy Blue (`#0B2249`), logo, dan daftar harga terbaru website.

## Format Video Tersedia
1. **`TaktisDigitalReels`** (`1080x1920`, 9:16, 24 detik @ 30fps) — Siap untuk **Instagram Reels, TikTok, YouTube Shorts, & Meta Ads**.
2. **`TaktisDigitalSquare`** (`1080x1080`, 1:1, 24 detik @ 30fps) — Siap untuk **Instagram Feed, Facebook Feed, & WhatsApp**.

## Cara Menggunakan

Masuk ke folder `video-ads` terlebih dahulu:
```bash
cd video-ads
```

### 1. Buka Pratinjau Interaktif (Remotion Studio)
```bash
npm run studio
```
Anda bisa memutar, menggeser timeline per frame, dan melihat perubahan kode secara langsung di browser.

### 2. Render Video MP4
- Render versi **Reels / TikTok (9:16)**:
  ```bash
  npm run render:reels
  ```
  Output: `video-ads/out/iklan-taktis-digital-reels.mp4`

- Render versi **Feed (1:1)**:
  ```bash
  npm run render:square
  ```
  Output: `video-ads/out/iklan-taktis-digital-feed.mp4`

## Mengganti BGM atau Menambah Voice-Over
- File BGM bawaan berada di `public/audio/bgm-tech.wav` dan SFX transisi di `public/audio/sfx-whoosh.wav`.
- Anda dapat mengganti `bgm-tech.wav` dengan lagu MP3/WAV pilihan Anda atau menambahkan `<Audio src={staticFile('audio/voiceover.mp3')} />` di `src/TaktisDigitalAd.tsx`.
