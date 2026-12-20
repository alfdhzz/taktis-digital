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

const HOOK_LINES = [
  { text: 'Bisnis Anda', delay: 4, highlight: false },
  { text: 'Layak Punya', delay: 26, highlight: false },
  { text: 'Website yang', delay: 48, highlight: false },
  { text: 'Profesional.', delay: 72, highlight: true },
];

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const headerY = interpolate(frame, [0, 22], [-18, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: 'clamp',
  });

  const barScale = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: { damping: 18, stiffness: 170, mass: 0.9 },
  });

  const subOpacity = interpolate(frame, [96, 118], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subY = interpolate(frame, [96, 120], [26, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const gentleZoom = interpolate(frame, [0, 156], [1, 1.035], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${REELS_COLORS.white} 0%, ${REELS_COLORS.ice} 100%)`,
        fontFamily: REELS_BODY_FONT,
        overflow: 'hidden',
      }}
    >
      {/* Subtle architectural radial lighting (no dot grid, no neon) */}
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          top: -260,
          right: -280,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, rgba(37, 99, 235, 0) 70%)',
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
          transform: `scale(${gentleZoom})`,
          transformOrigin: 'center center',
        }}
      >
        {/* Top Clean Brand Lockup */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            opacity: headerOpacity,
            transform: `translateY(${headerY}px)`,
          }}
        >
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 18,
              overflow: 'hidden',
              background: REELS_COLORS.ice,
              boxShadow: '0 8px 24px rgba(11, 34, 73, 0.12)',
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile('logo-taktis.png')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div>
            <div
              style={{
                fontFamily: REELS_HEADING_FONT,
                fontWeight: 800,
                fontSize: 30,
                color: REELS_COLORS.navy,
                letterSpacing: '-0.02em',
              }}
            >
              Taktis Digital
            </div>
            <div style={{ fontSize: 20, fontWeight: 500, color: REELS_COLORS.inkMuted, marginTop: 2 }}>
              Website &amp; Project IT
            </div>
          </div>
        </div>

        {/* Kinetic Masked Headline */}
        <div style={{ marginTop: 20 }}>
          {HOOK_LINES.map((line) => {
            const p = spring({
              frame: Math.max(0, frame - line.delay),
              fps,
              config: { damping: 20, stiffness: 190, mass: 0.85 },
            });
            const y = interpolate(p, [0, 1], [110, 0]);
            const op = interpolate(frame, [line.delay, line.delay + 12], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });

            return (
              <div key={line.text} style={{ overflow: 'hidden', paddingBottom: 8 }}>
                <div
                  style={{
                    fontFamily: REELS_HEADING_FONT,
                    fontWeight: 800,
                    fontSize: line.highlight ? 104 : 92,
                    lineHeight: 1.08,
                    letterSpacing: '-0.03em',
                    color: line.highlight ? REELS_COLORS.blueAccent : REELS_COLORS.navy,
                    transform: `translateY(${y}px)`,
                    opacity: op,
                  }}
                >
                  {line.text}
                </div>
              </div>
            );
          })}

          {/* Crisp Kinetic Accent Rule */}
          <div
            style={{
              marginTop: 28,
              width: 240,
              height: 8,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${REELS_COLORS.navy} 0%, ${REELS_COLORS.blueAccent} 100%)`,
              transform: `scaleX(${barScale})`,
              transformOrigin: 'left center',
            }}
          />

          {/* Calm Readable Sub-copy */}
          <p
            style={{
              marginTop: 38,
              fontSize: 34,
              lineHeight: 1.5,
              fontWeight: 500,
              color: REELS_COLORS.inkMuted,
              maxWidth: 780,
              opacity: subOpacity,
              transform: `translateY(${subY}px)`,
            }}
          >
            Tampilan rapi di semua layar, loading cepat, dan siap meningkatkan kepercayaan calon klien.
          </p>
        </div>

        {/* Clean Bottom Domain Line */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: `1.5px solid ${REELS_COLORS.iceBorder}`,
            paddingTop: 26,
            fontSize: 24,
            fontWeight: 600,
            color: REELS_COLORS.inkMuted,
            opacity: subOpacity,
          }}
        >
          <span>www.taktisdigital.my.id</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
