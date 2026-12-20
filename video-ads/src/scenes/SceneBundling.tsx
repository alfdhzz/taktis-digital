import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';

// ACT 4 @ 60fps: 180 frames (3.0 detik)
// Kinetic Split-Screen Entrance + Animated Rolling Price Counter + Smooth Kinetic Marquee Ribbon
export const SceneBundling: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const isSquare = height <= 1200;

  // Opposite-direction split-screen slide in (0..26 frames @ 60fps)
  const splitP = interpolate(frame, [0, 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Animated price counter ticking cleanly from 0.75 -> 1.1
  const counterVal = interpolate(frame, [16, 62], [750, 1100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const formattedPrice =
    counterVal >= 1090
      ? 'Rp1,1'
      : `Rp${(Math.round(counterVal / 50) * 50 / 1000).toFixed(2).replace('.', ',')}`;

  const textP = interpolate(frame, [26, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Continuous smooth marquee ticker at bottom
  const marqueeX = interpolate(frame, [0, 180], [0, -760]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDark, overflow: 'hidden', fontFamily: FONTS.sans }}>
      {/* TOP SPLIT PANEL (slides from left — safe for IG Reels top >= 250px) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: isSquare ? '62%' : '54%',
          background: COLORS.bgDark,
          transform: `translateX(${(splitP - 1) * 100}%)`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: isSquare ? '48px 80px' : '250px 140px 52px 72px',
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: '0.16em',
            color: COLORS.emeraldBright,
            marginBottom: isSquare ? 14 : 24,
          }}
        >
          03 / BUNDLING HEMAT UMKM
        </div>

        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: isSquare ? 124 : 156,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: '-0.045em',
            color: COLORS.white,
            marginBottom: 16,
          }}
        >
          {formattedPrice}
          <span style={{ color: COLORS.brand300 }}>jt</span>
        </div>

        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: isSquare ? 36 : 48,
            fontWeight: 700,
            lineHeight: 1.18,
            color: COLORS.slate200,
            opacity: textP,
            transform: `translateY(${(1 - textP) * 20}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.serif,
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: isSquare ? 46 : 60,
              color: COLORS.brand300,
            }}
          >
            Website Landing Page
          </span>{' '}
          + Kelola Medsos 1 Bulan.
        </div>
      </div>

      {/* BOTTOM SPLIT PANEL (slides from right — content stays above IG Reels bottom 430px caption bar!) */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: isSquare ? '38%' : '46%',
          background: COLORS.card,
          borderTop: `2px solid ${COLORS.borderBright}`,
          transform: `translateX(${(1 - splitP) * 100}%)`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          gap: isSquare ? 24 : 42,
          padding: isSquare ? '36px 80px 0 80px' : '52px 140px 420px 72px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 28,
            opacity: textP,
            transform: `translateY(${(1 - textP) * 24}px)`,
          }}
        >
          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 16, color: COLORS.brand300, fontWeight: 600 }}>
              KELOLA MEDSOS SAJA
            </div>
            <div
              style={{
                fontFamily: FONTS.heading,
                fontSize: isSquare ? 36 : 40,
                fontWeight: 800,
                color: COLORS.white,
                marginTop: 6,
              }}
            >
              Rp500rb<span style={{ fontSize: 20, color: COLORS.slate300 }}>/bln</span>
            </div>
            <div style={{ fontSize: 18, color: COLORS.slate300, marginTop: 4 }}>
              8–10 Feed IG / TikTok rutin
            </div>
          </div>

          <div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 16, color: COLORS.brand300, fontWeight: 600 }}>
              BUNDLING BISNIS
            </div>
            <div
              style={{
                fontFamily: FONTS.heading,
                fontSize: isSquare ? 36 : 40,
                fontWeight: 800,
                color: COLORS.white,
                marginTop: 6,
              }}
            >
              Mulai Rp2,3jt
            </div>
            <div style={{ fontSize: 18, color: COLORS.slate300, marginTop: 4 }}>
              Company Profile 4–6 Hal + Medsos
            </div>
          </div>
        </div>

        {/* Kinetic Marquee Ticker (positioned safely above IG Reels bottom caption overlay) */}
        <div
          style={{
            marginLeft: isSquare ? -80 : -72,
            marginRight: isSquare ? -80 : -140,
            padding: '16px 0',
            background: COLORS.bgDark,
            borderTop: `1px solid ${COLORS.border}`,
            borderBottom: isSquare ? 'none' : `1px solid ${COLORS.border}`,
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          <div
            style={{
              display: 'inline-block',
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: '0.14em',
              color: COLORS.brand200,
              transform: `translateX(${marqueeX}px)`,
            }}
          >
            TERIMA BERES DIGITAL &nbsp;•&nbsp; ESTIMASI 3–5 HARI KERJA &nbsp;•&nbsp; GRATIS DOMAIN 1 TAHUN &nbsp;•&nbsp; 100% HAK MILIK &nbsp;•&nbsp; TERIMA BERES DIGITAL &nbsp;•&nbsp; ESTIMASI 3–5 HARI KERJA &nbsp;•&nbsp; GRATIS DOMAIN 1 TAHUN &nbsp;•&nbsp;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
