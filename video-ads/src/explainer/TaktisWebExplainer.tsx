import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { REELS_BODY_FONT, REELS_COLORS, REELS_HEADING_FONT } from '../reels01/reelsTheme';

const CHECK_ICON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// ==================== ACT 1: BRAND INTRO (120f = 4.0s @ 30fps) ====================
const Act1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 20, stiffness: 170 } });
  const line1 = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 20, stiffness: 170 } });
  const line2 = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 20, stiffness: 170 } });
  const subOp = interpolate(frame, [42, 58], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pillOp = interpolate(frame, [56, 72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(145deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 55%, ${REELS_COLORS.navyDeep} 100%)`,
        fontFamily: REELS_BODY_FONT,
        padding: '64px 88px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: interpolate(logoSpring, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(logoSpring, [0, 1], [18, 0])}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, overflow: 'hidden', background: REELS_COLORS.ice, boxShadow: '0 8px 20px rgba(2,8,22,0.28)' }}>
            <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 24, color: REELS_COLORS.white }}>Taktis Digital</div>
            <div style={{ fontSize: 14, fontWeight: 500, color: REELS_COLORS.blueSoft }}>Partner Website &amp; Solusi IT Bisnis</div>
          </div>
        </div>
        <div style={{ fontSize: 15, fontWeight: 600, color: REELS_COLORS.blueSoft }}>www.taktisdigital.my.id</div>
      </div>

      {/* Main Statement */}
      <div style={{ maxWidth: 980 }}>
        <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.blueBright, marginBottom: 16 }}>
          Profil Singkat Layanan
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontFamily: REELS_HEADING_FONT,
              fontWeight: 800,
              fontSize: 64,
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              color: REELS_COLORS.white,
              transform: `translateY(${interpolate(line1, [0, 1], [70, 0])}px)`,
              opacity: interpolate(frame, [14, 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}
          >
            Website Profesional &amp; Sistem IT
          </div>
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontFamily: REELS_HEADING_FONT,
              fontWeight: 800,
              fontSize: 64,
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              color: REELS_COLORS.blueBright,
              transform: `translateY(${interpolate(line2, [0, 1], [70, 0])}px)`,
              opacity: interpolate(frame, [26, 36], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}
          >
            untuk UMKM hingga Perusahaan (PT).
          </div>
        </div>

        <p style={{ marginTop: 22, fontSize: 23, lineHeight: 1.55, color: REELS_COLORS.inkLight, maxWidth: 820, opacity: subOp }}>
          Tampil lebih kredibel di pencarian Google, rapi di semua layar HP &amp; laptop, dan 100% menjadi hak milik penuh bisnis Anda.
        </p>
      </div>

      {/* Bottom Highlights */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 36,
          paddingTop: 22,
          borderTop: '1px solid rgba(147,197,253,0.22)',
          opacity: pillOp,
          fontSize: 16,
          fontWeight: 600,
          color: REELS_COLORS.white,
        }}
      >
        <span>Cepat &amp; Responsif</span>
        <span style={{ color: 'rgba(147,197,253,0.45)' }}>|</span>
        <span>Keamanan HTTPS (SSL)</span>
        <span style={{ color: 'rgba(147,197,253,0.45)' }}>|</span>
        <span>DP 50% Aman • 100% Hak Milik</span>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 2: TWO CLEAR PATHS — UMKM vs PT (135f = 4.5s) ====================
const Act2Packages: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftSpring = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 19, stiffness: 165 } });
  const rightSpring = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 19, stiffness: 165 } });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(170deg, ${REELS_COLORS.white} 0%, ${REELS_COLORS.ice} 100%)`,
        fontFamily: REELS_BODY_FONT,
        padding: '58px 80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.blueAccent, marginBottom: 8 }}>
          Dua Jalur Paket Transparan
        </div>
        <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 44, lineHeight: 1.18, letterSpacing: '-0.02em', color: REELS_COLORS.navy }}>
          Pilih Sesuai Skala &amp; Kebutuhan Bisnis Anda.
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
        {/* Left Card: UMKM */}
        <div
          style={{
            background: REELS_COLORS.white,
            border: `1.5px solid ${REELS_COLORS.iceBorder}`,
            borderRadius: 24,
            padding: '32px 34px',
            boxShadow: '0 14px 36px rgba(11,34,73,0.06)',
            transform: `translateY(${interpolate(leftSpring, [0, 1], [40, 0])}px)`,
            opacity: interpolate(frame, [10, 22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: REELS_COLORS.blueAccent, marginBottom: 6 }}>
            Kategori 1
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 30, color: REELS_COLORS.navy, marginBottom: 18 }}>
            Untuk UMKM
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { title: 'UMKM Starter (Landing Page)', price: 'Mulai Rp300rb' },
              { title: 'UMKM Growth (Katalog & Profil)', price: 'Mulai Rp1,3 Juta' },
              { title: 'UMKM Custom (Fitur Khusus)', price: 'Sesuai Kebutuhan' },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: 12,
                  borderBottom: `1px solid ${REELS_COLORS.iceBorder}`,
                }}
              >
                <span style={{ fontSize: 17, fontWeight: 600, color: REELS_COLORS.inkDark }}>{item.title}</span>
                <span style={{ fontFamily: REELS_HEADING_FONT, fontSize: 17, fontWeight: 800, color: REELS_COLORS.navy }}>{item.price}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, fontSize: 15, color: REELS_COLORS.inkMuted, lineHeight: 1.5 }}>
            Cepat tayang 2–7 hari kerja, gratis domain &amp; server 1 tahun, langsung terhubung ke WhatsApp.
          </div>
        </div>

        {/* Right Card: Perusahaan (PT) */}
        <div
          style={{
            background: `linear-gradient(155deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 100%)`,
            borderRadius: 24,
            padding: '32px 34px',
            boxShadow: '0 18px 42px rgba(11,34,73,0.18)',
            transform: `translateY(${interpolate(rightSpring, [0, 1], [40, 0])}px)`,
            opacity: interpolate(frame, [24, 36], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: REELS_COLORS.blueSoft, marginBottom: 6 }}>
            Kategori 2
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 30, color: REELS_COLORS.white, marginBottom: 18 }}>
            Untuk Perusahaan (PT)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { title: 'Company Profile PT', price: 'Mulai Rp2,5 Juta' },
              { title: 'Corporate Plus (B2B & ID/EN)', price: 'Mulai Rp4,5 Juta' },
              { title: 'Custom Web App & Sistem IT', price: 'Sesuai Kebutuhan' },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: 12,
                  borderBottom: '1px solid rgba(147,197,253,0.22)',
                }}
              >
                <span style={{ fontSize: 17, fontWeight: 600, color: REELS_COLORS.white }}>{item.title}</span>
                <span style={{ fontFamily: REELS_HEADING_FONT, fontSize: 17, fontWeight: 800, color: REELS_COLORS.blueBright }}>{item.price}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, fontSize: 15, color: REELS_COLORS.inkLight, lineHeight: 1.5 }}>
            Admin mandiri, SEO korporat, garansi teknis, serta tersedia Surat Penawaran Resmi (PDF) untuk pengajuan kantor.
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 600, color: REELS_COLORS.inkMuted }}>
        <span>Semua paket transparan tanpa biaya tersembunyi</span>
        <span style={{ color: REELS_COLORS.navy }}>www.taktisdigital.my.id</span>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 3: REAL WEBSITE PREVIEW + 4 STEPS (135f = 4.5s) ====================
const Act3Workflow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const screenSpring = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 20, stiffness: 160 } });
  const scrollY = interpolate(frame, [18, 122], [0, -520], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const steps = [
    { num: '1', title: 'Konsultasi Gratis via WA', desc: 'Diskusi kebutuhan usaha & pilih paket paling pas.' },
    { num: '2', title: 'DP 50% & Kirim Materi', desc: 'Cukup kirim logo, info singkat & foto — teks kami rapikan.' },
    { num: '3', title: 'Pengerjaan & Revisi', desc: 'Pantau progres tampilan dan ajukan revisi dengan mudah.' },
    { num: '4', title: 'Website Online & Hak Milik', desc: 'Pelunasan saat siap tayang + garansi teknis.' },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 55%, ${REELS_COLORS.navyDeep} 100%)`,
        fontFamily: REELS_BODY_FONT,
        padding: '58px 80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.blueBright, marginBottom: 8 }}>
          Alur Kerja Praktis &amp; Hasil Nyata
        </div>
        <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 42, color: REELS_COLORS.white }}>
          Dari Diskusi Singkat Hingga Siap Online.
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.08fr 0.92fr', gap: 40, alignItems: 'center' }}>
        {/* Clean Live Website Frame (No fake macOS dots!) */}
        <div
          style={{
            height: 410,
            borderRadius: 20,
            overflow: 'hidden',
            border: '1.5px solid rgba(147,197,253,0.34)',
            background: '#08152C',
            boxShadow: '0 24px 56px rgba(2,8,22,0.45)',
            transform: `translateY(${interpolate(screenSpring, [0, 1], [35, 0])}px)`,
          }}
        >
          <Img
            src={staticFile('site-desktop-capture.png')}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              transform: `translateY(${scrollY}px)`,
            }}
          />
        </div>

        {/* 4 Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {steps.map((s, idx) => {
            const delay = 10 + idx * 18;
            const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 20, stiffness: 170 } });
            const op = interpolate(frame, [delay, delay + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div
                key={s.num}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 16,
                  padding: '15px 18px',
                  borderRadius: 16,
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(147,197,253,0.22)',
                  opacity: op,
                  transform: `translateX(${interpolate(p, [0, 1], [36, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    background: REELS_COLORS.blueAccent,
                    color: '#FFFFFF',
                    fontFamily: REELS_HEADING_FONT,
                    fontWeight: 800,
                    fontSize: 16,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {s.num}
                </div>
                <div>
                  <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 700, fontSize: 19, color: REELS_COLORS.white }}>{s.title}</div>
                  <div style={{ fontSize: 14.5, color: REELS_COLORS.inkLight, marginTop: 3, lineHeight: 1.42 }}>{s.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 600, color: REELS_COLORS.blueSoft }}>
        <span>Dikerjakan langsung oleh tim Taktis Digital tanpa perantara</span>
        <span style={{ color: REELS_COLORS.white }}>@taktis.digital</span>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 4: CLEAN OUTRO CTA (126f = 4.2s) ====================
const Act4Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardSpring = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 18, stiffness: 165 } });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 55%, ${REELS_COLORS.navyDeep} 100%)`,
        fontFamily: REELS_BODY_FONT,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 96px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 920,
          background: REELS_COLORS.white,
          borderRadius: 28,
          padding: '48px 56px',
          textAlign: 'center',
          boxShadow: '0 28px 70px rgba(2,8,22,0.45)',
          transform: `scale(${interpolate(cardSpring, [0, 1], [0.94, 1])})`,
          opacity: interpolate(frame, [4, 16], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ width: 78, height: 78, borderRadius: 20, overflow: 'hidden', margin: '0 auto 20px auto', background: REELS_COLORS.ice, boxShadow: '0 10px 24px rgba(11,34,73,0.14)' }}>
          <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 42, lineHeight: 1.18, color: REELS_COLORS.navy }}>
          Siap Bangun Website Resmi Bisnis Anda?
        </div>
        <p style={{ fontSize: 19, color: REELS_COLORS.inkMuted, marginTop: 12, marginBottom: 30, lineHeight: 1.5 }}>
          Konsultasi awal 100% gratis — ceritakan kebutuhan UMKM atau perusahaan Anda bersama tim Taktis Digital.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 16,
            padding: '20px 0',
            borderTop: `1.5px solid ${REELS_COLORS.iceBorder}`,
            borderBottom: `1.5px solid ${REELS_COLORS.iceBorder}`,
            marginBottom: 28,
          }}
        >
          {[
            { k: 'WhatsApp', v: '0878-0405-4071' },
            { k: 'Website', v: 'taktisdigital.my.id' },
            { k: 'Instagram', v: '@taktis.digital' },
          ].map((c) => (
            <div key={c.k}>
              <div style={{ fontSize: 13, fontWeight: 600, color: REELS_COLORS.inkMuted }}>{c.k}</div>
              <div style={{ fontFamily: REELS_HEADING_FONT, fontSize: 19, fontWeight: 800, color: REELS_COLORS.navy, marginTop: 4 }}>{c.v}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '14px 32px', borderRadius: 999, background: REELS_COLORS.navy, color: REELS_COLORS.white, fontFamily: REELS_HEADING_FONT, fontWeight: 700, fontSize: 19 }}>
          <span style={{ width: 24, height: 24, borderRadius: '50%', background: REELS_COLORS.emerald, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{CHECK_ICON}</span>
          <span>Konsultasi Gratis via WhatsApp Sekarang</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Total = (120 + 135 + 135 + 126) - (3 * 12) = 480 frames (16.0s @ 30fps)
const T = 12;

export const TaktisWebExplainer: React.FC = () => {
  const { durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: REELS_COLORS.navyDeep }}>
      <Audio
        src={staticFile('audio/bgm-studio-modern.wav')}
        volume={(f) => interpolate(f, [0, 10, durationInFrames - 24, durationInFrames], [0, 0.44, 0.44, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
      />
      {[108, 231, 354].map((from) => (
        <Sequence key={`w-${from}`} from={from} durationInFrames={16}>
          <Audio src={staticFile('audio/sfx-whoosh-clean.wav')} volume={0.22} />
        </Sequence>
      ))}
      <Sequence from={378} durationInFrames={20}>
        <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.22} />
      </Sequence>

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={120}><Act1Intro /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={135}><Act2Packages /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={135}><Act3Workflow /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={126}><Act4Outro /></TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
