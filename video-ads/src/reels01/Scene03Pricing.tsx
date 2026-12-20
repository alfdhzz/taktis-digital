import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { REELS_BODY_FONT, REELS_COLORS, REELS_HEADING_FONT, SAFE_PADDING } from './reelsTheme';

const PACKAGES = [
  {
    name: 'Paket Starter',
    type: 'Landing Page UMKM & Promosi',
    price: 'Rp750rb',
    meta: '1 Halaman • Gratis Domain & Server 1 Thn • 3–5 Hari',
    featured: false,
    delay: 18,
  },
  {
    name: 'Paket Business',
    type: 'Company Profile Perusahaan & Klinik',
    price: 'Rp2 Juta',
    meta: 'Hingga 6 Halaman • Admin Mandiri • SEO & Maps • 7–14 Hari',
    featured: true,
    delay: 46,
  },
  {
    name: 'Paket Custom',
    type: 'Web App & Sistem Operasional IT',
    price: 'Rp5 Juta',
    meta: 'Kasir, Inventaris, Booking • Login Bertingkat • 3–6 Minggu',
    featured: false,
    delay: 74,
  },
];

export const Scene03Pricing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 180 },
  });
  const headerY = interpolate(headerSpring, [0, 1], [36, 0]);
  const headerOp = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: 'clamp' });

  // Spotlight emphasis kicks in cleanly on beat after all 3 packages land (frame 128)
  const focusProgress = spring({
    frame: Math.max(0, frame - 128),
    fps,
    config: { damping: 18, stiffness: 140, mass: 0.9 },
  });

  const footerOp = interpolate(frame, [104, 126], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(175deg, ${REELS_COLORS.white} 0%, ${REELS_COLORS.ice} 100%)`,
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
        {/* Clean Header */}
        <div style={{ opacity: headerOp, transform: `translateY(${headerY}px)` }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: REELS_COLORS.blueAccent,
              marginBottom: 14,
            }}
          >
            Paket Harga Resmi
          </div>
          <div
            style={{
              fontFamily: REELS_HEADING_FONT,
              fontWeight: 800,
              fontSize: 64,
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              color: REELS_COLORS.navy,
            }}
          >
            Harga Transparan,
            <br />
            Estimasi Jelas.
          </div>
        </div>

        {/* 3 Clean Studio Pricing Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26, marginTop: 18 }}>
          {PACKAGES.map((pkg) => {
            const p = spring({
              frame: Math.max(0, frame - pkg.delay),
              fps,
              config: { damping: 19, stiffness: 165, mass: 0.85 },
            });
            const slideX = interpolate(p, [0, 1], [90, 0]);
            const op = interpolate(frame, [pkg.delay, pkg.delay + 14], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });

            const activeScale = pkg.featured
              ? interpolate(focusProgress, [0, 1], [1, 1.032])
              : interpolate(focusProgress, [0, 1], [1, 0.985]);

            const isHighlighted = pkg.featured;

            return (
              <div
                key={pkg.name}
                style={{
                  background: isHighlighted
                    ? `linear-gradient(145deg, ${REELS_COLORS.navy} 0%, ${REELS_COLORS.navyMid} 100%)`
                    : REELS_COLORS.white,
                  border: isHighlighted
                    ? `2px solid ${REELS_COLORS.blueAccent}`
                    : `1.5px solid ${REELS_COLORS.iceBorder}`,
                  borderRadius: 28,
                  padding: '36px 38px',
                  boxShadow: isHighlighted
                    ? '0 24px 52px rgba(11, 34, 73, 0.22)'
                    : '0 10px 28px rgba(11, 34, 73, 0.06)',
                  opacity: op,
                  transform: `translateX(${slideX}px) scale(${activeScale})`,
                  transformOrigin: 'center center',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20 }}>
                  <div>
                    {isHighlighted && (
                      <div
                        style={{
                          fontSize: 19,
                          fontWeight: 700,
                          color: REELS_COLORS.blueSoft,
                          marginBottom: 6,
                        }}
                      >
                        Paling diminati
                      </div>
                    )}
                    <div
                      style={{
                        fontFamily: REELS_HEADING_FONT,
                        fontWeight: 800,
                        fontSize: 36,
                        color: isHighlighted ? REELS_COLORS.white : REELS_COLORS.navy,
                      }}
                    >
                      {pkg.name}
                    </div>
                    <div
                      style={{
                        fontSize: 23,
                        fontWeight: 500,
                        color: isHighlighted ? REELS_COLORS.inkLight : REELS_COLORS.inkMuted,
                        marginTop: 6,
                      }}
                    >
                      {pkg.type}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div
                      style={{
                        fontSize: 19,
                        fontWeight: 600,
                        color: isHighlighted ? REELS_COLORS.blueSoft : REELS_COLORS.inkMuted,
                      }}
                    >
                      Mulai
                    </div>
                    <div
                      style={{
                        fontFamily: REELS_HEADING_FONT,
                        fontWeight: 800,
                        fontSize: 44,
                        color: isHighlighted ? REELS_COLORS.white : REELS_COLORS.navy,
                        marginTop: 2,
                      }}
                    >
                      {pkg.price}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 22,
                    paddingTop: 18,
                    borderTop: isHighlighted
                      ? '1.5px solid rgba(147, 197, 253, 0.22)'
                      : `1.5px solid ${REELS_COLORS.ice}`,
                    fontSize: 22,
                    fontWeight: 600,
                    color: isHighlighted ? '#DBEAFE' : '#1E477A',
                  }}
                >
                  {pkg.meta}
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Footer Note */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 23,
            fontWeight: 600,
            color: REELS_COLORS.inkMuted,
            opacity: footerOp,
          }}
        >
          <span>Semua paket 100% hak milik penuh</span>
          <span style={{ color: REELS_COLORS.navy }}>taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
