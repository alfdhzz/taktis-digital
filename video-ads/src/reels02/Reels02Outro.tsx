import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { COMMERCIAL_COLORS, COMMERCIAL_FONT } from './commercialTheme';

// ACT 5 @ 60fps: 150 frames (2.5 detik)
// Ultra-clean Apple / Brand Commercial End-Card (tanpa tabel kartu ramai, murni logo + domain + WA!)
export const Reels02Outro: React.FC = () => {
  const frame = useCurrentFrame();

  const logoP = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const textP = interpolate(frame, [14, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const ctaP = interpolate(frame, [30, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const gentleScale = interpolate(frame, [24, 150], [1, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${COMMERCIAL_COLORS.navyDeep} 0%, ${COMMERCIAL_COLORS.navy} 65%, ${COMMERCIAL_COLORS.navyMid} 100%)`,
        justifyContent: 'center',
        alignItems: 'center',
        padding: '260px 100px 440px 100px',
        fontFamily: COMMERCIAL_FONT,
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Subtle Studio Halo Behind Logo */}
      <div
        style={{
          position: 'absolute',
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(89, 133, 189, 0.28) 0%, transparent 66%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${gentleScale})`,
        }}
      >
        {/* Crisp Official Logo */}
        <div
          style={{
            width: 132,
            height: 132,
            borderRadius: 32,
            overflow: 'hidden',
            background: '#FFFFFF',
            boxShadow: '0 26px 60px rgba(0, 0, 0, 0.48)',
            marginBottom: 32,
            opacity: logoP,
            transform: `scale(${interpolate(logoP, [0, 1], [0.78, 1])})`,
          }}
        >
          <Img
            src={staticFile('logo-taktis.jpeg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Brand Name */}
        <div
          style={{
            opacity: textP,
            transform: `translateY(${(1 - textP) * 24}px)`,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: '-0.035em',
              color: COMMERCIAL_COLORS.white,
              lineHeight: 1.05,
            }}
          >
            Taktis Digital
          </div>
          <div
            style={{
              marginTop: 14,
              fontSize: 28,
              fontWeight: 600,
              color: '#93C5FD',
            }}
          >
            www.taktisdigital.my.id
          </div>
        </div>

        {/* Minimal White WhatsApp Bar */}
        <div
          style={{
            marginTop: 46,
            padding: '22px 44px',
            borderRadius: 999,
            background: COMMERCIAL_COLORS.white,
            color: COMMERCIAL_COLORS.navyDeep,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: '-0.01em',
            boxShadow: '0 20px 48px rgba(0, 0, 0, 0.35)',
            opacity: ctaP,
            transform: `translateY(${(1 - ctaP) * 22}px)`,
          }}
        >
          WA 0878-0405-4071
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 22,
            fontWeight: 600,
            color: '#CBD5E1',
            opacity: ctaP,
          }}
        >
          Konsultasi gratis • @taktis.digital
        </div>
      </div>
    </AbsoluteFill>
  );
};
