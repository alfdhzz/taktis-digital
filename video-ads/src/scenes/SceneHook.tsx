import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';

// ACT 1 @ 60fps: 168 frames (2.8 detik)
// 0..96: Warm Paper Editorial Hook ("Bisnis bagus." / italic serif "Website-nya?")
// 96..168: 50/50 Vertical Split-Curtain Wipe ke Deep Navy + Camera Zoom ("Waktunya tampil meyakinkan.")
export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const isSquare = height <= 1200;

  // Mask reveal line 1 & line 2 (super crisp 60fps ease-out)
  const line1Y = interpolate(frame, [4, 30], [115, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const line2Y = interpolate(frame, [26, 54], [115, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const highlightW = interpolate(frame, [46, 76], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Subtle camera push on paper hook
  const paperScale = interpolate(frame, [0, 96], [1, 1.035], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Split-screen curtain wipe starting at frame 92 (over 22 frames @ 60fps = 0.36s)
  const curtainProgress = interpolate(frame, [92, 114], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Dark layer text reveal & subtle zoom-in
  const darkTextY = interpolate(frame, [104, 134], [110, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const darkScale = interpolate(frame, [104, 168], [0.94, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const darkSubOp = interpolate(frame, [122, 142], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.paper, overflow: 'hidden' }}>
      {/* LAYER A: Warm Editorial Paper Hook */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: isSquare ? '72px 88px' : '260px 140px 440px 80px',
          transform: `scale(${paperScale})`,
          fontFamily: FONTS.sans,
        }}
      >
        {/* Architectural corner registration marks (inside IG Reels Safe Zone) */}
        <div
          style={{
            position: 'absolute',
            top: isSquare ? 48 : 265,
            left: 64,
            right: isSquare ? 56 : 140,
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: '0.14em',
            color: COLORS.inkMuted,
          }}
        >
          <span>+ TAKTIS DIGITAL®</span>
          <span>01 / STUDIO WEB</span>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: isSquare ? 48 : 445,
            left: 64,
            right: isSquare ? 56 : 140,
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: FONTS.mono,
            fontSize: 17,
            color: COLORS.inkMuted,
          }}
        >
          <span>ID — 2026</span>
          <span>SCROLL &amp; KONVERSI +</span>
        </div>

        {/* Left Signature Navy Bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            width: 18,
            background: COLORS.bg,
          }}
        />

        {/* Line 1: Bold Geometric Display */}
        <div style={{ overflow: 'hidden', marginBottom: 6 }}>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: isSquare ? 92 : 114,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
              color: COLORS.ink,
              transform: `translateY(${line1Y}%)`,
            }}
          >
            Bisnis bagus.
          </div>
        </div>

        {/* Line 2: Expressive Instrument Serif Italic + Dynamic Ink Underline */}
        <div style={{ overflow: 'hidden', paddingBottom: 16 }}>
          <div
            style={{
              position: 'relative',
              display: 'inline-block',
              fontFamily: FONTS.serif,
              fontStyle: 'italic',
              fontSize: isSquare ? 114 : 142,
              fontWeight: 400,
              lineHeight: 1.02,
              letterSpacing: '-0.02em',
              color: COLORS.brand600,
              transform: `translateY(${line2Y}%)`,
            }}
          >
            Website-nya?
            <div
              style={{
                position: 'absolute',
                left: 0,
                bottom: 6,
                height: 7,
                width: `${highlightW}%`,
                background: COLORS.bg,
                borderRadius: 4,
              }}
            />
          </div>
        </div>
      </AbsoluteFill>

      {/* LAYER B: 50/50 Vertical Split-Curtain Wipe into Deep Navy */}
      {curtainProgress > 0 && (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
          {/* Top curtain panel */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '50.5%',
              background: COLORS.bgDark,
              transform: `translateY(${(curtainProgress - 1) * 100}%)`,
            }}
          />
          {/* Bottom curtain panel */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50.5%',
              background: COLORS.bgDark,
              transform: `translateY(${(1 - curtainProgress) * 100}%)`,
            }}
          />

          {/* Center Dark Kinetic Reveal */}
          {frame >= 102 && (
            <AbsoluteFill
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                padding: isSquare ? '64px' : '260px 90px 420px 90px',
                transform: `scale(${darkScale})`,
              }}
            >
              <div style={{ overflow: 'hidden' }}>
                <div
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: isSquare ? 78 : 98,
                    fontWeight: 800,
                    lineHeight: 1.04,
                    letterSpacing: '-0.04em',
                    color: COLORS.white,
                    transform: `translateY(${darkTextY}%)`,
                  }}
                >
                  Waktunya tampil
                  <br />
                  <span
                    style={{
                      fontFamily: FONTS.serif,
                      fontStyle: 'italic',
                      fontWeight: 400,
                      fontSize: isSquare ? 96 : 122,
                      color: COLORS.brand300,
                      letterSpacing: '-0.015em',
                    }}
                  >
                    meyakinkan.
                  </span>
                </div>
              </div>

              <div
                style={{
                  marginTop: 26,
                  fontFamily: FONTS.mono,
                  fontSize: isSquare ? 20 : 22,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: COLORS.slate300,
                  opacity: darkSubOp,
                }}
              >
                NEXT.JS • CLEAN CODE • SIAP KONVERSI
              </div>
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
