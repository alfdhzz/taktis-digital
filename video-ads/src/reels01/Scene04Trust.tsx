import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { REELS_BODY_FONT, REELS_COLORS, REELS_HEADING_FONT, SAFE_PADDING } from './reelsTheme';

const TRUST_STEPS = [
  {
    num: '01',
    title: 'DP 50% Aman & Bertahap',
    desc: 'Pelunasan 50% baru dilakukan setelah website selesai dicek dan siap online.',
    delay: 20,
  },
  {
    num: '02',
    title: 'Cukup Kirim Logo & Foto',
    desc: 'Susunan teks, desain, domain, dan server kami bantu rapikan terima beres.',
    delay: 52,
  },
  {
    num: '03',
    title: 'Garansi Teknis 30 Hari',
    desc: 'Didampingi langsung oleh tim pengembang setelah website resmi tayang.',
    delay: 84,
  },
];

export const Scene04Trust: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 180 },
  });
  const headerY = interpolate(headerSpring, [0, 1], [36, 0]);
  const headerOp = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: 'clamp' });

  const lineProgress = interpolate(frame, [20, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 52%, ${REELS_COLORS.navyDeep} 100%)`,
        fontFamily: REELS_BODY_FONT,
        overflow: 'hidden',
      }}
    >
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
        {/* Header */}
        <div style={{ opacity: headerOp, transform: `translateY(${headerY}px)` }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: REELS_COLORS.blueSoft,
              marginBottom: 14,
            }}
          >
            Kenapa Taktis Digital
          </div>
          <div
            style={{
              fontFamily: REELS_HEADING_FONT,
              fontWeight: 800,
              fontSize: 68,
              lineHeight: 1.14,
              letterSpacing: '-0.025em',
              color: REELS_COLORS.white,
            }}
          >
            Proses Mudah,
            <br />
            <span style={{ color: REELS_COLORS.blueBright }}>Terima Beres.</span>
          </div>
        </div>

        {/* Clean Vertical Timeline Steps (no nested box soup) */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 46, paddingLeft: 6 }}>
          {/* Animated connecting vertical accent line */}
          <div
            style={{
              position: 'absolute',
              top: 34,
              left: 41,
              width: 3,
              height: 440,
              background: 'rgba(147, 197, 253, 0.16)',
              borderRadius: 99,
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 34,
              left: 41,
              width: 3,
              height: 440 * lineProgress,
              background: `linear-gradient(180deg, ${REELS_COLORS.blueBright} 0%, ${REELS_COLORS.emerald} 100%)`,
              borderRadius: 99,
            }}
          />

          {TRUST_STEPS.map((step) => {
            const p = spring({
              frame: Math.max(0, frame - step.delay),
              fps,
              config: { damping: 19, stiffness: 170 },
            });
            const y = interpolate(p, [0, 1], [48, 0]);
            const op = interpolate(frame, [step.delay, step.delay + 16], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });

            return (
              <div
                key={step.num}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 32,
                  opacity: op,
                  transform: `translateY(${y}px)`,
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    width: 74,
                    height: 74,
                    borderRadius: 22,
                    background: REELS_COLORS.navyCard,
                    border: '2px solid rgba(96, 165, 250, 0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: REELS_HEADING_FONT,
                    fontWeight: 800,
                    fontSize: 28,
                    color: REELS_COLORS.white,
                    flexShrink: 0,
                    boxShadow: '0 10px 26px rgba(3, 10, 24, 0.35)',
                  }}
                >
                  {step.num}
                </div>
                <div style={{ paddingTop: 4 }}>
                  <div
                    style={{
                      fontFamily: REELS_HEADING_FONT,
                      fontWeight: 800,
                      fontSize: 38,
                      color: REELS_COLORS.white,
                      lineHeight: 1.2,
                    }}
                  >
                    {step.title}
                  </div>
                  <div
                    style={{
                      fontSize: 27,
                      lineHeight: 1.5,
                      color: REELS_COLORS.inkLight,
                      marginTop: 10,
                    }}
                  >
                    {step.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Bottom Footer */}
        <div
          style={{
            borderTop: '1.5px solid rgba(147, 197, 253, 0.2)',
            paddingTop: 26,
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 23,
            fontWeight: 600,
            color: REELS_COLORS.blueSoft,
          }}
        >
          <span>Konsultasi awal 100% gratis</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
