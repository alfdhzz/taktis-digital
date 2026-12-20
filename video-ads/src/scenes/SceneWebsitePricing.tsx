import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';
import { InteractiveCursor } from '../components/InteractiveCursor';

// ACT 3 @ 60fps: 264 frames (4.4 detik)
// Daftar Harga Editorial Swiss + Kursor interaktif mengklik paket "02 Business" (frame 138)
// sehingga baris 02 langsung berubah aktif ke Deep Navy secara dinamis!
const ROWS = [
  {
    num: '01',
    title: 'Starter — Landing Page',
    meta: '1 halaman • Domain & Server 1 thn • 3–5 hari kerja',
    price: 'Rp750rb',
  },
  {
    num: '02',
    title: 'Business — Company Profile',
    meta: 'Hingga 6 hal • Admin mandiri • SEO + Maps • 7–14 hari',
    price: 'Rp2 jt',
  },
  {
    num: '03',
    title: 'Custom — Web App & IT',
    meta: 'Kasir, Inventaris, Booking • Login bertingkat • 3–6 minggu',
    price: 'Rp5 jt',
  },
];

export const SceneWebsitePricing: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const isSquare = height <= 1200;

  // Camera zoom settle coming out of Act 2's punch-zoom
  const settleScale = interpolate(frame, [0, 28], [1.1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const headP = interpolate(frame, [4, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Interactive cursor glides from Row 1 onto Row 2 and clicks at frame 138!
  const clickFrame = 138;
  const cursorP = interpolate(frame, [74, 128], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const cursorOp = interpolate(frame, [68, 84, 232, 250], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const targetX = isSquare ? 620 : 540;
  const targetY = isSquare ? 585 : 915;
  const cursorX = interpolate(cursorP, [0, 1], [width - 150, targetX]);
  const cursorY = interpolate(cursorP, [0, 1], [isSquare ? 340 : 580, targetY]);

  // Row 2 becomes actively selected right when cursor clicks (frame 138)!
  const isRow2Selected = frame >= clickFrame;
  const selectScale = isRow2Selected
    ? interpolate(frame, [clickFrame, clickFrame + 16], [0.985, 1.015], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.paper,
        justifyContent: 'center',
        alignItems: 'center',
        padding: isSquare ? '64px 72px' : '250px 145px 430px 68px',
        fontFamily: FONTS.sans,
        transform: `scale(${settleScale})`,
      }}
    >
      {/* Top Navy Architectural Strip */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 14,
          background: COLORS.bg,
        }}
      />

      <div style={{ width: '100%', maxWidth: 940 }}>
        {/* Header */}
        <div
          style={{
            marginBottom: isSquare ? 32 : 52,
            opacity: headP,
            transform: `translateY(${(1 - headP) * 26}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: COLORS.brand600,
              marginBottom: 14,
            }}
          >
            02 / INVESTASI TRANSPARAN
          </div>
          <div
            style={{
              fontFamily: FONTS.heading,
              fontSize: isSquare ? 56 : 72,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.035em',
              color: COLORS.ink,
            }}
          >
            Pilih sesuai{' '}
            <span
              style={{
                fontFamily: FONTS.serif,
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: isSquare ? 68 : 88,
                color: COLORS.brand600,
              }}
            >
              skala bisnis.
            </span>
          </div>
        </div>

        {/* 3 Swiss Editorial Ledger Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: isSquare ? 14 : 20 }}>
          {ROWS.map((row, idx) => {
            const p = interpolate(frame, [16 + idx * 18, 44 + idx * 18], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            const active = idx === 1 && isRow2Selected;

            return (
              <div
                key={row.num}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 24,
                  padding: active
                    ? isSquare
                      ? '28px 32px'
                      : '36px 36px'
                    : isSquare
                      ? '24px 16px'
                      : '30px 16px',
                  borderRadius: active ? 22 : 12,
                  background: active ? COLORS.bg : 'transparent',
                  borderTop: active ? 'none' : `1.5px solid ${COLORS.paperBorder}`,
                  borderBottom: idx === ROWS.length - 1 ? `1.5px solid ${COLORS.paperBorder}` : 'none',
                  boxShadow: active ? '0 24px 50px rgba(7, 20, 43, 0.28)' : 'none',
                  opacity: p,
                  transform: `translateY(${(1 - p) * 32}px) scale(${idx === 1 ? selectScale : 1})`,
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 18,
                        fontWeight: 700,
                        color: active ? COLORS.brand300 : COLORS.brand600,
                      }}
                    >
                      {row.num}
                    </span>
                    {active && (
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          letterSpacing: '0.1em',
                          color: COLORS.emeraldBright,
                        }}
                      >
                        ★ PALING DIMINATI
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: isSquare ? 30 : 32,
                      fontWeight: 800,
                      letterSpacing: '-0.025em',
                      color: active ? COLORS.white : COLORS.ink,
                      marginBottom: 6,
                    }}
                  >
                    {row.title}
                  </div>
                  <div
                    style={{
                      fontSize: isSquare ? 19 : 20,
                      color: active ? COLORS.brand200 : COLORS.inkMuted,
                      fontWeight: 500,
                    }}
                  >
                    {row.meta}
                  </div>
                </div>

                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 14,
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      color: active ? COLORS.brand300 : COLORS.inkMuted,
                    }}
                  >
                    MULAI
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.heading,
                      fontSize: isSquare ? 42 : 44,
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                      color: active ? COLORS.white : COLORS.bg,
                    }}
                  >
                    {row.price}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: isSquare ? 26 : 40,
            fontFamily: FONTS.mono,
            fontSize: isSquare ? 17 : 19,
            color: COLORS.inkMuted,
            fontWeight: 600,
            opacity: interpolate(frame, [60, 82], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          DP 50% DI AWAL • PELUNASAN SETELAH WEBSITE SIAP ONLINE
        </div>
      </div>

      {/* Dark Interactive Cursor Clicking Row 2 */}
      <InteractiveCursor
        x={cursorX}
        y={cursorY}
        opacity={cursorOp}
        clickProgressFrame={frame - clickFrame}
        darkCursor
        scale={isSquare ? 1.05 : 1.25}
      />
    </AbsoluteFill>
  );
};
