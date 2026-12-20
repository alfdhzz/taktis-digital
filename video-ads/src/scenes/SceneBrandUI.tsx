import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';
import { InteractiveCursor } from '../components/InteractiveCursor';

// ACT 2 @ 60fps: 324 frames (5.4 detik)
// Panggung 3D Multi-Perangkat (Desktop MacBook + Mobile iPhone) menampilkan website ASLI
// + Kursor interaktif bergerak & klik tombol WA (frame 248) + Camera Zoom-Punch ke Act 3 (frames 276..324)!
export const SceneBrandUI: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isSquare = height <= 1200;

  // Smooth stage entrance
  const entry = interpolate(frame, [0, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // 3D Camera gentle orbit
  const desktopRotY = interpolate(frame, [0, 240], [-14, -4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const desktopRotX = interpolate(frame, [0, 240], [10, 3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const phoneRotY = interpolate(frame, [0, 200], [18, -3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Real live mobile site smooth human scroll
  const phoneScrollY = interpolate(frame, [30, 210], [0, isSquare ? -680 : -860], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Interactive Cursor motion: glides onto the real CTA button inside the live mockup, hovers, clicks at frame 248!
  const cursorEnter = interpolate(frame, [155, 225], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const cursorOp = interpolate(frame, [150, 168], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const targetX = isSquare ? 320 : 285;
  const targetY = isSquare ? 590 : 815;
  const startX = width - 160;
  const startY = height - 480;
  // Curved Bezier-like offset for organic human hand motion
  const arcOffset = Math.sin(cursorEnter * Math.PI) * -90;
  const cursorX = interpolate(cursorEnter, [0, 1], [startX, targetX]);
  const cursorY = interpolate(cursorEnter, [0, 1], [startY, targetY]) + arcOffset;

  const clickFrame = 248;
  const clickProgress = frame - clickFrame;

  // Cinematic Camera Zoom-Punch after click (frames 274..324)
  const zoomP = interpolate(frame, [274, 324], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  const stageScale = interpolate(zoomP, [0, 1], [1, 2.35]);
  const flashOp = interpolate(frame, [306, 324], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        overflow: 'hidden',
        fontFamily: FONTS.sans,
      }}
    >
      {/* Subtle architectural coordinate background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.12,
          backgroundImage: `radial-gradient(${COLORS.brand300} 1.2px, transparent 1.2px)`,
          backgroundSize: '32px 32px',
        }}
      />

      {/* Zoomable Camera Rig */}
      <AbsoluteFill
        style={{
          transform: `scale(${stageScale})`,
          transformOrigin: `${targetX}px ${targetY}px`,
        }}
      >
        {/* Top Editorial Caption (IG Reels Safe Top >= 260px) */}
        <div
          style={{
            position: 'absolute',
            top: isSquare ? 52 : 255,
            left: isSquare ? 64 : 68,
            right: isSquare ? 64 : 130,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            opacity: entry,
            transform: `translateY(${(1 - entry) * 24}px)`,
            zIndex: 20,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: '0.16em',
                color: COLORS.brand300,
                marginBottom: 8,
              }}
            >
              01 / LIVE PRODUCT SHOWCASE
            </div>
            <div
              style={{
                fontFamily: FONTS.heading,
                fontSize: isSquare ? 48 : 58,
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: '-0.035em',
                color: COLORS.white,
              }}
            >
              Cepat. Presisi.{' '}
              <span
                style={{
                  fontFamily: FONTS.serif,
                  fontStyle: 'italic',
                  fontWeight: 400,
                  fontSize: isSquare ? 58 : 72,
                  color: COLORS.brand300,
                }}
              >
                Siap jualan.
              </span>
            </div>
          </div>
        </div>

        {/* 3D MACBOOK BROWSER WINDOW (Real Desktop Live Site) */}
        <div
          style={{
            position: 'absolute',
            top: isSquare ? 235 : 465,
            left: isSquare ? 44 : 52,
            width: isSquare ? 780 : 840,
            borderRadius: 22,
            overflow: 'hidden',
            background: '#0A1931',
            border: '1.5px solid rgba(142, 181, 224, 0.35)',
            boxShadow: '0 40px 90px rgba(0, 0, 0, 0.65)',
            transform: `perspective(1600px) rotateY(${desktopRotY}deg) rotateX(${desktopRotX}deg) translateY(${(1 - entry) * 60}px)`,
            opacity: entry,
            zIndex: 10,
          }}
        >
          {/* Minimal Browser Chrome */}
          <div
            style={{
              height: 36,
              background: '#081428',
              borderBottom: '1px solid rgba(142, 181, 224, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 16px',
            }}
          >
            <div style={{ display: 'flex', gap: 8 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#334155' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#334155' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#334155' }} />
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                color: COLORS.slate300,
                letterSpacing: '0.04em',
              }}
            >
              www.taktisdigital.my.id
            </span>
            <span style={{ width: 40 }} />
          </div>
          <Img
            src={staticFile('site-desktop-capture.png')}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        {/* 3D FLOATING IPHONE (Inside IG Reels Safe Zone: bottom >= 435px, right >= 135px) */}
        <div
          style={{
            position: 'absolute',
            bottom: isSquare ? 52 : 440,
            right: isSquare ? 48 : 135,
            width: isSquare ? 330 : 385,
            height: isSquare ? 640 : 755,
            borderRadius: isSquare ? 44 : 50,
            padding: isSquare ? 11 : 12,
            background: 'linear-gradient(155deg, #2E4466 0%, #0A172E 100%)',
            border: '1.5px solid rgba(142, 181, 224, 0.45)',
            boxShadow: '0 45px 95px rgba(0, 0, 0, 0.78)',
            transform: `perspective(1500px) rotateY(${phoneRotY}deg) rotateX(4deg) translateY(${(1 - entry) * 110}px)`,
            opacity: entry,
            zIndex: 25,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: isSquare ? 34 : 44,
              overflow: 'hidden',
              background: COLORS.bg,
              position: 'relative',
            }}
          >
            {/* Dynamic Island */}
            <div
              style={{
                position: 'absolute',
                top: 12,
                left: '50%',
                transform: 'translateX(-50%)',
                width: isSquare ? 78 : 108,
                height: isSquare ? 20 : 26,
                borderRadius: 999,
                background: '#050B16',
                zIndex: 10,
              }}
            />
            <Img
              src={staticFile('site-mobile-capture.png')}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                transform: `translateY(${phoneScrollY}px)`,
              }}
            />
          </div>
        </div>

        {/* Bottom Left Technical Spec Stamp (Inside IG Reels Safe Zone) */}
        {!isSquare && (
          <div
            style={{
              position: 'absolute',
              bottom: 455,
              left: 64,
              maxWidth: 420,
              opacity: entry,
              zIndex: 20,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 17,
                color: COLORS.emeraldBright,
                fontWeight: 700,
                letterSpacing: '0.1em',
                marginBottom: 10,
              }}
            >
              ● LIGHTHOUSE 98+
            </div>
            <div
              style={{
                fontSize: 23,
                lineHeight: 1.42,
                color: COLORS.slate200,
                fontWeight: 500,
              }}
            >
              Responsif mulus di desktop maupun HP. Kode bersih, SEO siap, 100% hak milik penuh.
            </div>
          </div>
        )}

        {/* INTERACTIVE ANIMATED CURSOR CLICKING LIVE CTA */}
        <InteractiveCursor
          x={cursorX}
          y={cursorY}
          opacity={cursorOp}
          clickProgressFrame={clickProgress}
          scale={isSquare ? 1.05 : 1.25}
        />
      </AbsoluteFill>

      {/* Seamless Light Paper Flash Transition into Act 3 */}
      {flashOp > 0 && (
        <AbsoluteFill style={{ backgroundColor: COLORS.paper, opacity: flashOp, zIndex: 60 }} />
      )}
    </AbsoluteFill>
  );
};
