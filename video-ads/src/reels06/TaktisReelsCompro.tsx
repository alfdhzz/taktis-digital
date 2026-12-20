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
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { fade } from '@remotion/transitions/fade';
import { REELS_BODY_FONT, REELS_COLORS, REELS_HEADING_FONT, SAFE_PADDING } from '../reels01/reelsTheme';

// ==================== ACT 1: EXECUTIVE HOOK (150f) ====================
const ComproAct1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lines = [
    { text: 'Klien Perusahaan', delay: 4, accent: false },
    { text: 'Selalu Cek Website', delay: 26, accent: false },
    { text: 'Sebelum Deal.', delay: 50, accent: true },
  ];

  const ruleScale = spring({ frame: Math.max(0, frame - 64), fps, config: { damping: 18, stiffness: 170 } });
  const subOp = interpolate(frame, [82, 104], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 62, height: 62, borderRadius: 16, overflow: 'hidden', background: REELS_COLORS.ice }}>
            <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 28, color: REELS_COLORS.white }}>Taktis Digital</div>
            <div style={{ fontSize: 19, fontWeight: 500, color: REELS_COLORS.blueSoft }}>Website Company Profile</div>
          </div>
        </div>

        <div>
          {lines.map((l) => {
            const p = spring({ frame: Math.max(0, frame - l.delay), fps, config: { damping: 20, stiffness: 185 } });
            const y = interpolate(p, [0, 1], [100, 0]);
            const op = interpolate(frame, [l.delay, l.delay + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div key={l.text} style={{ overflow: 'hidden', paddingBottom: 8 }}>
                <div
                  style={{
                    fontFamily: REELS_HEADING_FONT,
                    fontWeight: 800,
                    fontSize: l.accent ? 92 : 80,
                    lineHeight: 1.12,
                    letterSpacing: '-0.03em',
                    color: l.accent ? REELS_COLORS.blueBright : REELS_COLORS.white,
                    transform: `translateY(${y}px)`,
                    opacity: op,
                  }}
                >
                  {l.text}
                </div>
              </div>
            );
          })}

          <div
            style={{
              marginTop: 28,
              width: 220,
              height: 7,
              borderRadius: 99,
              background: REELS_COLORS.blueBright,
              transform: `scaleX(${ruleScale})`,
              transformOrigin: 'left center',
            }}
          />

          <p style={{ marginTop: 34, fontSize: 32, lineHeight: 1.5, color: REELS_COLORS.inkLight, opacity: subOp }}>
            Pastikan kesan pertama perusahaan, klinik, atau instansi Anda langsung membangun rasa percaya.
          </p>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.blueSoft, borderTop: '1.5px solid rgba(147,197,253,0.2)', paddingTop: 24, display: 'flex', justifyContent: 'space-between' }}>
          <span>www.taktisdigital.my.id</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 2: MULTI-PAGE BLUEPRINT + LIVE SITE (240f) ====================
const PAGE_TABS = ['Beranda', 'Tentang', 'Layanan', 'Portofolio', 'Kontak'];

const ComproAct2Pages: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeIdx = Math.min(PAGE_TABS.length - 1, Math.floor(interpolate(frame, [18, 190], [0, PAGE_TABS.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
  const frameSpring = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 160 } });
  const scrollY = interpolate(frame, [30, 224], [0, -820], {
    easing: Easing.inOut(Easing.cubic),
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
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.blueAccent, marginBottom: 12 }}>
            Hingga 6 Halaman Lengkap
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.15, letterSpacing: '-0.025em', color: REELS_COLORS.navy }}>
            Struktur Website
            <br />
            Standar Korporat.
          </div>
        </div>

        {/* Animated Page Tabs Strip */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {PAGE_TABS.map((tab, i) => {
            const isActive = i === activeIdx;
            return (
              <div
                key={tab}
                style={{
                  padding: '14px 24px',
                  borderRadius: 14,
                  background: isActive ? REELS_COLORS.navy : REELS_COLORS.white,
                  border: `1.5px solid ${isActive ? REELS_COLORS.navy : REELS_COLORS.iceBorder}`,
                  color: isActive ? REELS_COLORS.white : REELS_COLORS.inkMuted,
                  fontFamily: REELS_HEADING_FONT,
                  fontWeight: 700,
                  fontSize: 23,
                  boxShadow: isActive ? '0 10px 24px rgba(11,34,73,0.18)' : 'none',
                }}
              >
                {tab}
              </div>
            );
          })}
        </div>

        {/* Clean Live Scrolling Desktop Capture */}
        <div
          style={{
            width: '100%',
            height: 600,
            borderRadius: 28,
            overflow: 'hidden',
            background: REELS_COLORS.navyDeep,
            border: `2px solid ${REELS_COLORS.iceBorder}`,
            boxShadow: '0 26px 64px rgba(11, 34, 73, 0.16)',
            transform: `translateY(${interpolate(frameSpring, [0, 1], [60, 0])}px)`,
          }}
        >
          <div style={{ height: 48, background: '#0A1E40', borderBottom: '1px solid rgba(147,197,253,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ padding: '6px 24px', borderRadius: 999, background: 'rgba(255,255,255,0.08)', color: '#DBEAFE', fontSize: 19, fontWeight: 600 }}>
              www.perusahaananda.com
            </span>
          </div>
          <div style={{ width: '100%', height: 552, overflow: 'hidden' }}>
            <Img src={staticFile('site-desktop-capture.png')} style={{ width: '100%', height: 'auto', display: 'block', transform: `translateY(${scrollY}px)` }} />
          </div>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between' }}>
          <span>Rapi di layar laptop maupun HP</span>
          <span style={{ color: REELS_COLORS.navy }}>taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 3: 4 FITUR UNGGULAN (228f) ====================
const COMPRO_FEATURES = [
  { num: '01', title: 'Domain .com / .id + SSL', desc: 'Alamat resmi profesional dengan sertifikat keamanan HTTPS aktif 1 tahun.', delay: 14 },
  { num: '02', title: 'Halaman Admin Mandiri', desc: 'Ubah teks, galeri proyek, dan informasi layanan sendiri kapan saja.', delay: 42 },
  { num: '03', title: 'SEO Dasar + Google Maps', desc: 'Terdaftar di pencarian Google agar kantor atau klinik mudah ditemukan.', delay: 70 },
  { num: '04', title: '7–14 Hari + 3x Revisi', desc: 'Jadwal pengerjaan terukur dengan 3x kesempatan revisi hingga sempurna.', delay: 98 },
];

const ComproAct3Features: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
        <div>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.blueSoft, marginBottom: 14 }}>
            Fasilitas Lengkap
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.15, color: REELS_COLORS.white }}>
            Siap Pakai untuk
            <br />
            <span style={{ color: REELS_COLORS.blueBright }}>Pertumbuhan Bisnis.</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {COMPRO_FEATURES.map((f) => {
            const p = spring({ frame: Math.max(0, frame - f.delay), fps, config: { damping: 18, stiffness: 170 } });
            const scale = interpolate(p, [0, 1], [0.88, 1]);
            const op = interpolate(frame, [f.delay, f.delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div
                key={f.num}
                style={{
                  background: 'rgba(255, 255, 255, 0.07)',
                  border: '1.5px solid rgba(147, 197, 253, 0.24)',
                  borderRadius: 28,
                  padding: '34px 30px',
                  opacity: op,
                  transform: `scale(${scale})`,
                }}
              >
                <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 24, color: REELS_COLORS.blueBright, marginBottom: 12 }}>{f.num}</div>
                <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 30, color: REELS_COLORS.white, lineHeight: 1.24 }}>{f.title}</div>
                <div style={{ fontSize: 22, lineHeight: 1.48, color: REELS_COLORS.inkLight, marginTop: 12 }}>{f.desc}</div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.blueSoft, borderTop: '1.5px solid rgba(147,197,253,0.2)', paddingTop: 24, display: 'flex', justifyContent: 'space-between' }}>
          <span>Cocok untuk PT, CV, Klinik &amp; Instansi</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 4: PAKET BUSINESS OFFER (228f) ====================
const ComproAct4Offer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 165 } });
  const specs = [
    'Hingga 6 halaman website responsif',
    'Gratis domain (.com / .id) & SSL 1 tahun',
    'Halaman Admin ubah teks & foto mandiri',
    'SEO Dasar + Google Maps + 3x revisi',
  ];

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
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.blueAccent, marginBottom: 12 }}>
            Paket Paling Diminati
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.15, letterSpacing: '-0.025em', color: REELS_COLORS.navy }}>
            Paket Business —
            <br />
            Company Profile.
          </div>
        </div>

        <div>
          <div
            style={{
              background: `linear-gradient(145deg, ${REELS_COLORS.navy} 0%, ${REELS_COLORS.navyMid} 100%)`,
              borderRadius: 30,
              padding: '42px 44px',
              color: REELS_COLORS.white,
              boxShadow: '0 22px 48px rgba(11, 34, 73, 0.22)',
              transform: `scale(${interpolate(cardSpring, [0, 1], [0.92, 1])})`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 600, color: REELS_COLORS.blueSoft }}>Investasi Terima Beres</div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 64, marginTop: 6 }}>Mulai Rp2.000.000</div>
            <div style={{ fontSize: 24, color: '#DBEAFE', marginTop: 10, fontWeight: 500 }}>
              Estimasi Pengerjaan: 7–14 Hari Kerja • DP 50% Aman
            </div>
          </div>

          <div
            style={{
              marginTop: 28,
              background: REELS_COLORS.white,
              border: `1.5px solid ${REELS_COLORS.iceBorder}`,
              borderRadius: 28,
              padding: '36px 38px',
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
              boxShadow: '0 12px 30px rgba(11, 34, 73, 0.06)',
            }}
          >
            {specs.map((spec, idx) => {
              const d = 34 + idx * 18;
              const op = interpolate(frame, [d, d + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
              const x = interpolate(frame, [d, d + 16], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
              return (
                <div key={spec} style={{ display: 'flex', alignItems: 'center', gap: 18, opacity: op, transform: `translateX(${x}px)` }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: REELS_COLORS.emerald, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span style={{ fontSize: 26, fontWeight: 600, color: REELS_COLORS.navy, lineHeight: 1.38 }}>{spec}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between' }}>
          <span>100% Hak Milik • Garansi 30 Hari</span>
          <span style={{ color: REELS_COLORS.navy }}>taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 5: OUTRO (186f) ====================
const ComproAct5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 18, stiffness: 165 } });
  const cardScale = interpolate(cardSpring, [0, 1], [0.92, 1]);
  const cardOp = interpolate(frame, [4, 20], [0, 1], { extrapolateRight: 'clamp' });
  const btnPulse = frame >= 76 && frame <= 106 ? 1 + 0.04 * Math.sin(((frame - 76) / 30) * Math.PI) : 1;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 52%, ${REELS_COLORS.navyDeep} 100%)`,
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
          justifyContent: 'center',
        }}
      >
        <div style={{ background: REELS_COLORS.white, borderRadius: 36, padding: '60px 50px', textAlign: 'center', boxShadow: '0 32px 80px rgba(2,8,22,0.48)', opacity: cardOp, transform: `scale(${cardScale})` }}>
          <div style={{ width: 118, height: 118, borderRadius: 28, overflow: 'hidden', margin: '0 auto 30px auto', background: REELS_COLORS.ice, boxShadow: '0 12px 28px rgba(11,34,73,0.16)' }}>
            <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 50, lineHeight: 1.18, letterSpacing: '-0.025em', color: REELS_COLORS.navy }}>
            Bangun Kredibilitas
            <br />
            Perusahaan Anda.
          </div>
          <p style={{ fontSize: 26, lineHeight: 1.5, color: REELS_COLORS.inkMuted, marginTop: 18, marginBottom: 38 }}>
            Konsultasi kebutuhan Company Profile perusahaan Anda bersama Taktis Digital.
          </p>
          <div style={{ borderTop: `1.5px solid ${REELS_COLORS.iceBorder}`, borderBottom: `1.5px solid ${REELS_COLORS.iceBorder}`, padding: '26px 0', display: 'flex', flexDirection: 'column', gap: 15 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 25 }}>
              <span style={{ color: REELS_COLORS.inkMuted }}>Website</span>
              <span style={{ color: REELS_COLORS.navy, fontWeight: 800, fontFamily: REELS_HEADING_FONT }}>www.taktisdigital.my.id</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 25 }}>
              <span style={{ color: REELS_COLORS.inkMuted }}>WhatsApp</span>
              <span style={{ color: REELS_COLORS.navy, fontWeight: 800, fontFamily: REELS_HEADING_FONT }}>0878-0405-4071</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 25 }}>
              <span style={{ color: REELS_COLORS.inkMuted }}>Instagram</span>
              <span style={{ color: REELS_COLORS.navy, fontWeight: 800, fontFamily: REELS_HEADING_FONT }}>@taktis.digital</span>
            </div>
          </div>
          <div style={{ marginTop: 38, padding: '26px 34px', borderRadius: 999, background: `linear-gradient(135deg, ${REELS_COLORS.navy} 0%, ${REELS_COLORS.navyMid} 100%)`, color: REELS_COLORS.white, fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 29, transform: `scale(${btnPulse})` }}>
            Pilih Paket Business via WA &#8594;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Total = (150 + 240 + 228 + 228 + 186) - (4 * 18) = 1032 - 72 = 960 frames (16.0s @ 60fps)
const T = 18;

export const TaktisReelsCompro: React.FC = () => {
  const { durationInFrames } = useVideoConfig();

  const whooshFrames = [132, 354, 564, 774];
  const popFrames = [50, 368, 396, 424, 452];
  const chimeFrames = [582, 868];

  return (
    <AbsoluteFill style={{ backgroundColor: REELS_COLORS.navyDeep }}>
      <Audio
        src={staticFile('audio/bgm-studio-executive.wav')}
        volume={(f) =>
          interpolate(f, [0, 12, durationInFrames - 45, durationInFrames], [0, 0.52, 0.52, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />
      {whooshFrames.map((from) => (
        <Sequence key={`w-${from}`} from={from} durationInFrames={26}>
          <Audio src={staticFile('audio/sfx-whoosh-clean.wav')} volume={0.26} />
        </Sequence>
      ))}
      {popFrames.map((from) => (
        <Sequence key={`p-${from}`} from={from} durationInFrames={10}>
          <Audio src={staticFile('audio/sfx-pop.wav')} volume={0.18} />
        </Sequence>
      ))}
      {chimeFrames.map((from) => (
        <Sequence key={`c-${from}`} from={from} durationInFrames={34}>
          <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.26} />
        </Sequence>
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={150}>
          <ComproAct1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-bottom' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={240}>
          <ComproAct2Pages />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={228}>
          <ComproAct3Features />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-left' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={228}>
          <ComproAct4Offer />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={186}>
          <ComproAct5Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
