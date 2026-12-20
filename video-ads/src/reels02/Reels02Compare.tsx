import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { COMMERCIAL_COLORS, COMMERCIAL_FONT } from './commercialTheme';

// ACT 4 @ 60fps: 168 frames (2.8 detik)
// 3-Beat Commercial Kinetic Flash ("1 Link." -> "Rapi." -> "Siap Closing.") + Clean Offer Reveal
export const Reels02Compare: React.FC = () => {
  const frame = useCurrentFrame();

  // 0..32: "1 Link." | 32..64: "Rapi." | 64..98: "Siap Closing." | 98..168: Clean Minimal Offer
  if (frame < 98) {
    const idx = frame < 32 ? 0 : frame < 64 ? 1 : 2;
    const local = frame - (idx === 0 ? 0 : idx === 1 ? 32 : 64);
    const scale = interpolate(local, [0, 12], [1.28, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    const beats = [
      { bg: COMMERCIAL_COLORS.white, color: COMMERCIAL_COLORS.navy, word: '1 Link.' },
      { bg: COMMERCIAL_COLORS.navyDeep, color: COMMERCIAL_COLORS.white, word: 'Rapi.' },
      { bg: COMMERCIAL_COLORS.navyMid, color: '#34D399', word: 'Siap Closing.' },
    ];
    const b = beats[idx];
    return (
      <AbsoluteFill
        style={{
          backgroundColor: b.bg,
          justifyContent: 'center',
          alignItems: 'center',
          padding: '260px 90px 420px 90px',
          fontFamily: COMMERCIAL_FONT,
        }}
      >
        <div
          style={{
            fontSize: idx === 2 ? 102 : 132,
            fontWeight: 800,
            letterSpacing: '-0.045em',
            color: b.color,
            textAlign: 'center',
            transform: `scale(${scale})`,
          }}
        >
          {b.word}
        </div>
      </AbsoluteFill>
    );
  }

  // Frames 98..168: Ultra-clean minimal price reveal (NO stacked boxes!)
  const local = frame - 98;
  const p = interpolate(local, [0, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COMMERCIAL_COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        padding: '260px 110px 430px 110px',
        fontFamily: COMMERCIAL_FONT,
        textAlign: 'center',
      }}
    >
      <div style={{ opacity: p, transform: `translateY(${(1 - p) * 32}px)` }}>
        <div style={{ fontSize: 24, fontWeight: 700, color: COMMERCIAL_COLORS.blueAccent, marginBottom: 16 }}>
          MULAI DARI
        </div>
        <div
          style={{
            fontSize: 132,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: '-0.045em',
            color: COMMERCIAL_COLORS.navyDeep,
          }}
        >
          Rp750rb
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 30,
            fontWeight: 700,
            color: COMMERCIAL_COLORS.darkText,
          }}
        >
          Website selesai dalam 3–5 hari kerja.
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 24,
            fontWeight: 600,
            color: COMMERCIAL_COLORS.mutedText,
          }}
        >
          Gratis domain &amp; server 1 tahun • 100% hak milik penuh.
        </div>
      </div>
    </AbsoluteFill>
  );
};
