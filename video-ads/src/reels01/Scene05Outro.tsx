import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { REELS_BODY_FONT, REELS_COLORS, REELS_HEADING_FONT, SAFE_PADDING } from './reelsTheme';

export const Scene05Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 18, stiffness: 165, mass: 0.9 },
  });
  const cardScale = interpolate(cardSpring, [0, 1], [0.92, 1]);
  const cardY = interpolate(cardSpring, [0, 1], [60, 0]);
  const cardOp = interpolate(frame, [4, 22], [0, 1], { extrapolateRight: 'clamp' });

  // Tactile subtle button emphasis on musical beat (frame 90)
  const btnPulse =
    frame >= 86 && frame <= 116
      ? 1 + 0.04 * Math.sin(((frame - 86) / 30) * Math.PI)
      : 1;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 52%, ${REELS_COLORS.navyDeep} 100%)`,
        fontFamily: REELS_BODY_FONT,
        overflow: 'hidden',
      }}
    >
      {/* Subtle studio backlight */}
      <div
        style={{
          position: 'absolute',
          width: 920,
          height: 920,
          top: '45%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(96, 165, 250, 0.22) 0%, rgba(11, 34, 73, 0) 68%)',
        }}
      />

      <div
        style={{
          width: '100%',
          height: '100%',
          padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            background: REELS_COLORS.white,
            borderRadius: 36,
            padding: '62px 52px',
            textAlign: 'center',
            boxShadow: '0 32px 84px rgba(2, 8, 22, 0.5)',
            opacity: cardOp,
            transform: `translateY(${cardY}px) scale(${cardScale})`,
          }}
        >
          {/* Official Main Logo */}
          <div
            style={{
              width: 124,
              height: 124,
              borderRadius: 30,
              overflow: 'hidden',
              margin: '0 auto 32px auto',
              background: REELS_COLORS.ice,
              boxShadow: '0 14px 34px rgba(11, 34, 73, 0.16)',
            }}
          >
            <Img
              src={staticFile('logo-taktis.png')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div
            style={{
              fontFamily: REELS_HEADING_FONT,
              fontWeight: 800,
              fontSize: 54,
              lineHeight: 1.16,
              letterSpacing: '-0.025em',
              color: REELS_COLORS.navy,
            }}
          >
            Siap Bangun Website
            <br />
            Bisnis Anda?
          </div>

          <p
            style={{
              fontSize: 27,
              lineHeight: 1.5,
              color: REELS_COLORS.inkMuted,
              marginTop: 20,
              marginBottom: 40,
            }}
          >
            Diskusi kebutuhan usaha Anda secara gratis bersama tim Taktis Digital.
          </p>

          {/* Clean Contact Lines */}
          <div
            style={{
              borderTop: `1.5px solid ${REELS_COLORS.iceBorder}`,
              borderBottom: `1.5px solid ${REELS_COLORS.iceBorder}`,
              padding: '28px 0',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26 }}>
              <span style={{ color: REELS_COLORS.inkMuted, fontWeight: 500 }}>Website</span>
              <span style={{ color: REELS_COLORS.navy, fontWeight: 800, fontFamily: REELS_HEADING_FONT }}>
                www.taktisdigital.my.id
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26 }}>
              <span style={{ color: REELS_COLORS.inkMuted, fontWeight: 500 }}>WhatsApp</span>
              <span style={{ color: REELS_COLORS.navy, fontWeight: 800, fontFamily: REELS_HEADING_FONT }}>
                0878-0405-4071
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26 }}>
              <span style={{ color: REELS_COLORS.inkMuted, fontWeight: 500 }}>Instagram</span>
              <span style={{ color: REELS_COLORS.navy, fontWeight: 800, fontFamily: REELS_HEADING_FONT }}>
                @taktis.digital
              </span>
            </div>
          </div>

          {/* Primary CTA Pill */}
          <div
            style={{
              marginTop: 40,
              padding: '28px 36px',
              borderRadius: 999,
              background: `linear-gradient(135deg, ${REELS_COLORS.navy} 0%, ${REELS_COLORS.navyMid} 100%)`,
              color: REELS_COLORS.white,
              fontFamily: REELS_HEADING_FONT,
              fontWeight: 800,
              fontSize: 30,
              boxShadow: '0 16px 36px rgba(11, 34, 73, 0.28)',
              transform: `scale(${btnPulse})`,
            }}
          >
            Konsultasi Gratis via WA &#8594;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
