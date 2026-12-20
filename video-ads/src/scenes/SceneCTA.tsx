import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';
import { InteractiveCursor } from '../components/InteractiveCursor';

// ACT 5 @ 60fps: 144 frames (2.4 detik)
// Penutup 3D Floating Business Card yang menyatu 100% dengan kartu nama asli Taktis Digital
// + kilau cahaya diagonal (specular sheen) + klik kursor pada nomor WhatsApp (frame 84)!
export const SceneCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isSquare = height <= 1200;

  const entry = interpolate(frame, [0, 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // 3D studio card tilt entrance + gentle luxury drift
  const rotX = interpolate(frame, [0, 44, 144], [22, 4, -2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const rotY = interpolate(frame, [0, 44, 144], [-14, -2, 4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Diagonal metallic sheen sweeping across the business card
  const sheenX = interpolate(frame, [24, 118], [-120, 220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  // Interactive cursor clicking WhatsApp number on card at frame 84!
  const clickFrame = 84;
  const cursorP = interpolate(frame, [38, 76], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const cursorOp = interpolate(frame, [34, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const targetX = isSquare ? 540 : 490;
  const targetY = isSquare ? 595 : 945;
  const cursorX = interpolate(cursorP, [0, 1], [width - 140, targetX]);
  const cursorY = interpolate(cursorP, [0, 1], [height - 460, targetY]);

  const waClicked = frame >= clickFrame;

  const contacts = [
    { label: 'WHATSAPP', value: '+62 878-0405-4071', highlight: waClicked },
    { label: 'INSTAGRAM', value: '@taktis.digital', highlight: false },
    { label: 'WEBSITE', value: 'www.taktisdigital.my.id', highlight: false },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        justifyContent: 'center',
        alignItems: 'center',
        padding: isSquare ? '48px 56px' : '250px 125px 430px 64px',
        fontFamily: FONTS.sans,
      }}
    >
      {/* Subtle Studio Spotlight */}
      <div
        style={{
          position: 'absolute',
          width: 960,
          height: 960,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(89, 133, 189, 0.22) 0%, transparent 68%)',
        }}
      />

      {/* Top Mono Caption (inside IG Reels Safe Zone) */}
      <div
        style={{
          position: 'absolute',
          top: isSquare ? 48 : 275,
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 600,
          letterSpacing: '0.18em',
          color: COLORS.brand300,
          opacity: entry,
        }}
      >
        KONSULTASI GRATIS • RESPON CEPAT
      </div>

      {/* 3D FLOATING REAL BUSINESS CARD */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: isSquare ? 940 : 880,
          borderRadius: 30,
          overflow: 'hidden',
          background: COLORS.paperLight,
          padding: isSquare ? '52px 64px 52px 56px' : '62px 62px 62px 54px',
          boxShadow: '0 48px 110px rgba(0, 0, 0, 0.65)',
          transform: `perspective(1600px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${interpolate(entry, [0, 1], [0.88, 1])})`,
          opacity: entry,
        }}
      >
        {/* Signature Right Vertical Navy Bar (mirrors user's real business card!) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: 32,
            background: `linear-gradient(180deg, ${COLORS.brand400} 0%, ${COLORS.bg} 70%, ${COLORS.bgDark} 100%)`,
          }}
        />

        {/* Sweeping Metallic Light Sheen */}
        <div
          style={{
            position: 'absolute',
            top: '-30%',
            bottom: '-30%',
            left: `${sheenX}%`,
            width: '32%',
            background:
              'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.55) 50%, transparent 100%)',
            transform: 'skewX(-18deg)',
            pointerEvents: 'none',
          }}
        />

        {/* Brand Lockup */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: isSquare ? 34 : 52 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 18,
              overflow: 'hidden',
              border: '1.5px solid #CBD5E1',
            }}
          >
            <Img
              src={staticFile('logo-taktis.jpeg')}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: COLORS.ink,
            }}
          >
            TAKTIS <span style={{ fontWeight: 400, color: COLORS.inkMuted }}>DIGITAL</span>
          </div>
        </div>

        {/* Editorial Closing Title */}
        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: isSquare ? 54 : 68,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.035em',
            color: COLORS.ink,
            marginBottom: isSquare ? 34 : 50,
          }}
        >
          Mulai proyek{' '}
          <span
            style={{
              fontFamily: FONTS.serif,
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: isSquare ? 66 : 82,
              color: COLORS.brand600,
            }}
          >
            hari ini.
          </span>
        </div>

        {/* Hairline Business Card Contact Rows */}
        <div style={{ borderTop: `1.5px solid ${COLORS.paperBorder}` }}>
          {contacts.map((c) => (
            <div
              key={c.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: isSquare ? '18px 10px' : '22px 12px',
                borderBottom: `1.5px solid ${COLORS.paperBorder}`,
                gap: 22,
                borderRadius: c.highlight ? 10 : 0,
                background: c.highlight ? 'rgba(16, 185, 129, 0.12)' : 'transparent',
              }}
            >
              <span
                style={{
                  width: 155,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: c.highlight ? COLORS.emerald : COLORS.brand600,
                  flexShrink: 0,
                }}
              >
                {c.label}
              </span>
              <span
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: isSquare ? 28 : 30,
                  fontWeight: 700,
                  color: c.highlight ? COLORS.bg : COLORS.ink,
                  letterSpacing: '-0.02em',
                }}
              >
                {c.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Micro CTA (inside IG Reels Safe Zone: bottom >= 445px) */}
      <div
        style={{
          position: 'absolute',
          bottom: isSquare ? 46 : 445,
          fontFamily: FONTS.mono,
          fontSize: 18,
          color: COLORS.slate300,
          letterSpacing: '0.08em',
          opacity: entry,
        }}
      >
        KUNJUNGI WWW.TAKTISDIGITAL.MY.ID →
      </div>

      {/* Cursor Clicking WhatsApp Number */}
      <InteractiveCursor
        x={cursorX}
        y={cursorY}
        opacity={cursorOp}
        clickProgressFrame={frame - clickFrame}
        darkCursor
        scale={isSquare ? 1.05 : 1.2}
      />
    </AbsoluteFill>
  );
};
