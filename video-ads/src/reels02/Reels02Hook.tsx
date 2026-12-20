import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { COMMERCIAL_COLORS, COMMERCIAL_FONT } from './commercialTheme';

// ACT 1 @ 60fps: 162 frames (2.7 detik)
// 3 rapid kinetic punch cuts (gaya iklan komersial murni — tanpa kartu, tanpa serif AI, tanpa badge)
// 0..54  : Pure White  -> "Chat masuk."
// 54..108: Deep Navy   -> "Cuma di-read."
// 108..162: Navy Mid   -> "Langsung hilang?"
export const Reels02Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const phase = frame < 54 ? 0 : frame < 108 ? 1 : 2;
  const local = frame - phase * 54;

  // Tight kinetic scale slam (1.26 -> 1.0) + subtle continuous drift (1.0 -> 1.03)
  const slam = interpolate(local, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const drift = interpolate(local, [14, 54], [1, 1.035], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(slam, [0, 1], [1.22, 1]) * drift;
  const slideY = interpolate(slam, [0, 1], [45, 0]);

  const configs = [
    {
      bg: COMMERCIAL_COLORS.white,
      color: COMMERCIAL_COLORS.darkText,
      accent: COMMERCIAL_COLORS.blueAccent,
      top: 'Chat',
      bottom: 'masuk.',
      sub: 'Calon klien tanya produk & harga.',
      subColor: '#475569',
    },
    {
      bg: COMMERCIAL_COLORS.navyDeep,
      color: COMMERCIAL_COLORS.white,
      accent: COMMERCIAL_COLORS.blueSoft,
      top: 'Cuma',
      bottom: 'di-read.',
      sub: '✓✓ Dibaca 14:02',
      subColor: '#60A5FA',
    },
    {
      bg: COMMERCIAL_COLORS.navy,
      color: COMMERCIAL_COLORS.white,
      accent: COMMERCIAL_COLORS.white,
      top: 'Langsung',
      bottom: 'hilang?',
      sub: 'Ini penyebab utamanya.',
      subColor: '#BDD3EE',
    },
  ];

  const c = configs[phase];

  // Dynamic wipe sweep bar at start of cut 2 & 3
  const wipeX =
    phase > 0
      ? interpolate(local, [0, 12], [-100, 100], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.inOut(Easing.cubic),
        })
      : 100;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: c.bg,
        justifyContent: 'center',
        alignItems: 'center',
        padding: '260px 120px 420px 120px',
        fontFamily: COMMERCIAL_FONT,
        overflow: 'hidden',
      }}
    >
      {/* Kinetic Center Typography */}
      <div
        style={{
          textAlign: 'center',
          transform: `translateY(${slideY}px) scale(${scale})`,
        }}
      >
        <div
          style={{
            fontSize: 112,
            fontWeight: 800,
            lineHeight: 0.98,
            letterSpacing: '-0.045em',
            color: c.color,
          }}
        >
          {c.top}
        </div>
        <div
          style={{
            fontSize: 118,
            fontWeight: 800,
            lineHeight: 1.02,
            letterSpacing: '-0.045em',
            color: c.accent,
          }}
        >
          {c.bottom}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            fontWeight: 600,
            color: c.subColor,
            letterSpacing: '-0.01em',
            opacity: interpolate(local, [8, 20], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {c.sub}
        </div>
      </div>

      {/* Fast Kinetic Color-Bar Wipe Flash */}
      {phase > 0 && local < 14 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: COMMERCIAL_COLORS.blueLight,
            transform: `translateX(${wipeX}%)`,
            opacity: 0.85,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
