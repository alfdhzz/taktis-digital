import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { REELS_BODY_FONT, REELS_COLORS, REELS_HEADING_FONT, SAFE_PADDING } from './reelsTheme';

export const Scene02Showcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 180, mass: 0.9 },
  });
  const titleY = interpolate(titleSpring, [0, 1], [44, 0]);
  const titleOp = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });

  // Desktop laptop mockup entrance
  const deskSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.95 },
  });
  const deskY = interpolate(deskSpring, [0, 1], [120, 0]);
  const deskScale = interpolate(deskSpring, [0, 1], [0.92, 1]);
  const deskRotX = interpolate(frame, [14, 70, 282], [12, 2, -1.5], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Mobile iPhone mockup entrance (staggered on beat)
  const phoneSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 17, stiffness: 160, mass: 0.9 },
  });
  const phoneX = interpolate(phoneSpring, [0, 1], [150, 0]);
  const phoneY = interpolate(phoneSpring, [0, 1], [80, 0]);
  const phoneOp = interpolate(frame, [42, 58], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Live smooth website scroll inside BOTH real captures!
  const desktopScroll = interpolate(frame, [48, 250], [0, -780], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const mobileScroll = interpolate(frame, [66, 258], [0, -680], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle realistic glass reflection sweep
  const sheenX = interpolate(frame, [30, 150], [-400, 1200], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const statsOp = interpolate(frame, [82, 108], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 45%, ${REELS_COLORS.navyDeep} 100%)`,
        fontFamily: REELS_BODY_FONT,
        overflow: 'hidden',
      }}
    >
      {/* Calm ambient glow */}
      <div
        style={{
          position: 'absolute',
          width: 860,
          height: 860,
          top: 240,
          left: '50%',
          transform: 'translateX(-50%)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(96, 165, 250, 0.18) 0%, rgba(11, 34, 73, 0) 68%)',
        }}
      />

      <div
        style={{
          width: '100%',
          height: '100%',
          padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Clean Editorial Header */}
        <div style={{ opacity: titleOp, transform: `translateY(${titleY}px)` }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: REELS_COLORS.blueSoft,
              marginBottom: 16,
            }}
          >
            Standar Kualitas Website
          </div>
          <div
            style={{
              fontFamily: REELS_HEADING_FONT,
              fontWeight: 800,
              fontSize: 64,
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              color: REELS_COLORS.white,
            }}
          >
            Presisi di Laptop,
            <br />
            <span style={{ color: REELS_COLORS.blueBright }}>Rapi di Layar HP.</span>
          </div>
        </div>

        {/* 3D Perspective Dual-Device Real Site Showcase */}
        <div
          style={{
            position: 'relative',
            height: 670,
            marginTop: 28,
            perspective: 1400,
          }}
        >
          {/* Desktop Clean Browser Frame (no fake macOS 3 dots) */}
          <div
            style={{
              position: 'absolute',
              top: 10,
              left: 0,
              width: 810,
              height: 530,
              borderRadius: 24,
              overflow: 'hidden',
              background: REELS_COLORS.navyDeep,
              border: '2px solid rgba(147, 197, 253, 0.28)',
              boxShadow: '0 32px 72px rgba(3, 10, 24, 0.58)',
              transform: `translateY(${deskY}px) scale(${deskScale}) rotateX(${deskRotX}deg)`,
              transformOrigin: 'center center',
            }}
          >
            {/* Clean Minimal Address Bar */}
            <div
              style={{
                height: 46,
                background: '#0A1E40',
                borderBottom: '1px solid rgba(147, 197, 253, 0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 20px',
              }}
            >
              <div
                style={{
                  padding: '6px 24px',
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: '#DBEAFE',
                  fontSize: 18,
                  fontWeight: 600,
                }}
              >
                www.taktisdigital.my.id
              </div>
            </div>

            {/* Live Scrolling Desktop Screenshot */}
            <div style={{ position: 'relative', width: '100%', height: 484, overflow: 'hidden' }}>
              <Img
                src={staticFile('site-desktop-capture.png')}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transform: `translateY(${desktopScroll}px)`,
                }}
              />
              {/* Subtle glass glare */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: sheenX,
                  width: 180,
                  height: '100%',
                  background:
                    'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>

          {/* Floating Mobile Device Frame (Bottom Right) */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: 310,
              height: 550,
              borderRadius: 42,
              padding: 10,
              background: '#0A1830',
              border: '2.5px solid rgba(147, 197, 253, 0.4)',
              boxShadow: '0 36px 80px rgba(2, 8, 22, 0.72)',
              opacity: phoneOp,
              transform: `translate(${phoneX}px, ${phoneY}px)`,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 32,
                overflow: 'hidden',
                background: REELS_COLORS.navy,
                position: 'relative',
              }}
            >
              {/* Subtle dynamic island */}
              <div
                style={{
                  position: 'absolute',
                  top: 10,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 78,
                  height: 18,
                  borderRadius: 999,
                  background: '#050D1C',
                  zIndex: 4,
                }}
              />
              <Img
                src={staticFile('site-mobile-capture.png')}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transform: `translateY(${mobileScroll}px)`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Clean Metric Strip (no nested boxes) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 24,
            borderTop: '1.5px solid rgba(147, 197, 253, 0.22)',
            paddingTop: 32,
            opacity: statsOp,
          }}
        >
          {[
            { val: '98+', lbl: 'Skor Performa' },
            { val: 'HTTPS', lbl: 'Keamanan SSL' },
            { val: '100%', lbl: 'Hak Milik Penuh' },
          ].map((item) => (
            <div key={item.lbl}>
              <div
                style={{
                  fontFamily: REELS_HEADING_FONT,
                  fontWeight: 800,
                  fontSize: 40,
                  color: REELS_COLORS.white,
                }}
              >
                {item.val}
              </div>
              <div style={{ fontSize: 21, fontWeight: 500, color: REELS_COLORS.blueSoft, marginTop: 4 }}>
                {item.lbl}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
