import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { COMMERCIAL_COLORS, COMMERCIAL_FONT } from './commercialTheme';

// ACT 3 @ 60fps: 282 frames (4.7 detik)
// REAL ANIMATED BEFORE / AFTER WIPE SLIDER (clip-path sweep!)
// Sebuah garis slider vertikal menyapu layar dari kanan ke kiri, secara nyata menghapus
// tampilan "BEFORE (Tanpa Website)" dan membuka website resmi "www.taktisdigital.my.id" yang langsung di-scroll!
export const Reels02After: React.FC = () => {
  const frame = useCurrentFrame();

  // Slider sweeps dramatically across the canvas: starts at 85% -> sweeps to 18% -> settles cleanly at 0% (full After!)
  const sliderPct = interpolate(frame, [16, 108, 148, 190], [88, 14, 14, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Live website scroll once revealed!
  const scrollY = interpolate(frame, [110, 270], [0, -760], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const labelAfterOp = interpolate(frame, [70, 105], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COMMERCIAL_COLORS.navyDeep, fontFamily: COMMERCIAL_FONT, overflow: 'hidden' }}>
      {/* ==================== UNDERNEATH LAYER: AFTER (CLEAN LIVE WEBSITE) ==================== */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(160deg, ${COMMERCIAL_COLORS.navyDeep} 0%, ${COMMERCIAL_COLORS.navy} 100%)`,
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '260px 100px 440px 100px',
        }}
      >
        <div style={{ textAlign: 'center', opacity: labelAfterOp }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#34D399', letterSpacing: '0.12em' }}>
            SESUDAH PUNYA WEBSITE
          </div>
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              color: COMMERCIAL_COLORS.white,
              letterSpacing: '-0.035em',
              marginTop: 6,
            }}
          >
            Langsung dipercaya klien.
          </div>
        </div>

        {/* Clean Centered Live Scrolling Smartphone */}
        <div
          style={{
            width: 480,
            height: 920,
            borderRadius: 60,
            padding: 15,
            background: 'linear-gradient(145deg, #3B5B8C 0%, #0B1930 100%)',
            border: '2px solid rgba(147, 197, 253, 0.5)',
            boxShadow: '0 45px 95px rgba(0, 0, 0, 0.72)',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 46,
              overflow: 'hidden',
              background: COMMERCIAL_COLORS.navy,
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 14,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 112,
                height: 28,
                borderRadius: 999,
                background: '#000',
                zIndex: 10,
              }}
            />
            <Img
              src={staticFile('site-mobile-capture.png')}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                transform: `translateY(${scrollY}px)`,
              }}
            />
          </div>
        </div>

        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: '#BDD3EE',
            opacity: labelAfterOp,
          }}
        >
          Muncul di Google • Cepat di HP • Langsung ke WhatsApp
        </div>
      </AbsoluteFill>

      {/* ==================== TOP CLIPPED LAYER: BEFORE (WIPED AWAY BY SLIDER) ==================== */}
      {sliderPct > 0.2 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#E2E8F0',
            clipPath: `inset(0 ${100 - sliderPct}% 0 0)`,
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '260px 100px 440px 100px',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#DC2626', letterSpacing: '0.12em' }}>
              SEBELUM PUNYA WEBSITE
            </div>
            <div
              style={{
                fontSize: 54,
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.035em',
                marginTop: 6,
              }}
            >
              Info tercecer di chat.
            </div>
          </div>

          {/* Faded Monochrome Messy Phone Silhouette */}
          <div
            style={{
              width: 480,
              height: 920,
              borderRadius: 60,
              padding: 15,
              background: '#94A3B8',
              boxShadow: '0 30px 60px rgba(15, 23, 42, 0.2)',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 46,
                background: '#F8FAFC',
                padding: '90px 32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 24,
                color: '#475569',
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 800, color: '#0F172A' }}>
                Tanpa Website Resmi:
              </div>
              <div style={{ fontSize: 24, fontWeight: 600, padding: '18px 20px', background: '#E2E8F0', borderRadius: 16 }}>
                ✕ Balas harga manual tiap hari
              </div>
              <div style={{ fontSize: 24, fontWeight: 600, padding: '18px 20px', background: '#E2E8F0', borderRadius: 16 }}>
                ✕ Nama usaha hilang di Google
              </div>
              <div style={{ fontSize: 24, fontWeight: 600, padding: '18px 20px', background: '#E2E8F0', borderRadius: 16 }}>
                ✕ Klien pindah ke kompetitor
              </div>
            </div>
          </div>

          <div style={{ fontSize: 24, fontWeight: 600, color: '#64748B' }}>
            Kalah kesan pertama sebelum sempat menjelaskan.
          </div>
        </AbsoluteFill>
      )}

      {/* ==================== GLOWING VERTICAL WIPE SLIDER HANDLE ==================== */}
      {sliderPct > 0.2 && sliderPct < 99.5 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${sliderPct}%`,
            width: 5,
            background: COMMERCIAL_COLORS.white,
            boxShadow: '0 0 28px rgba(255, 255, 255, 0.9)',
            transform: 'translateX(-50%)',
            zIndex: 40,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 76,
              height: 76,
              borderRadius: '50%',
              background: COMMERCIAL_COLORS.white,
              color: COMMERCIAL_COLORS.navyDeep,
              fontSize: 26,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
            }}
          >
            ◄ ►
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
