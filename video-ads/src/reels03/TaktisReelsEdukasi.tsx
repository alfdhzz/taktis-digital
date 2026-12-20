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

// ==================== ACT 1: HOOK + LIVE SEARCH TYPING (150f) ====================
const EduAct1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const query = 'jasa terpercaya terdekat...';
  const typedLen = Math.floor(interpolate(frame, [16, 84], [0, query.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const cursorVisible = Math.floor(frame / 16) % 2 === 0;

  const lines = [
    { text: '3 Alasan', delay: 6, accent: true },
    { text: 'Calon Klien Ragu', delay: 28, accent: false },
    { text: 'Saat Bisnis Belum', delay: 50, accent: false },
    { text: 'Punya Website.', delay: 72, accent: false },
  ];

  const barSpring = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 20, stiffness: 170 } });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(170deg, ${REELS_COLORS.white} 0%, ${REELS_COLORS.ice} 100%)`,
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
        {/* Top Lockup */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 62, height: 62, borderRadius: 16, overflow: 'hidden', background: REELS_COLORS.ice, boxShadow: '0 8px 20px rgba(11,34,73,0.12)' }}>
            <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 28, color: REELS_COLORS.navy }}>Taktis Digital</div>
            <div style={{ fontSize: 19, fontWeight: 500, color: REELS_COLORS.inkMuted }}>Edukasi Digital Bisnis</div>
          </div>
        </div>

        {/* Kinetic Headline */}
        <div>
          {lines.map((l) => {
            const p = spring({ frame: Math.max(0, frame - l.delay), fps, config: { damping: 20, stiffness: 185 } });
            const y = interpolate(p, [0, 1], [95, 0]);
            const op = interpolate(frame, [l.delay, l.delay + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div key={l.text} style={{ overflow: 'hidden', paddingBottom: 6 }}>
                <div
                  style={{
                    fontFamily: REELS_HEADING_FONT,
                    fontWeight: 800,
                    fontSize: l.accent ? 86 : 78,
                    lineHeight: 1.12,
                    letterSpacing: '-0.03em',
                    color: l.accent ? REELS_COLORS.blueAccent : REELS_COLORS.navy,
                    transform: `translateY(${y}px)`,
                    opacity: op,
                  }}
                >
                  {l.text}
                </div>
              </div>
            );
          })}

          {/* Clean Simulated Search Bar */}
          <div
            style={{
              marginTop: 52,
              background: REELS_COLORS.white,
              border: `2px solid ${REELS_COLORS.iceBorder}`,
              borderRadius: 999,
              padding: '26px 36px',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              boxShadow: '0 16px 38px rgba(11, 34, 73, 0.08)',
              transform: `scale(${interpolate(barSpring, [0, 1], [0.92, 1])})`,
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={REELS_COLORS.blueAccent} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <div style={{ fontSize: 30, fontWeight: 500, color: REELS_COLORS.navy }}>
              {query.slice(0, typedLen)}
              <span style={{ opacity: cursorVisible ? 1 : 0, color: REELS_COLORS.blueAccent, fontWeight: 700 }}>|</span>
            </div>
          </div>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between', borderTop: `1.5px solid ${REELS_COLORS.iceBorder}`, paddingTop: 24 }}>
          <span>Simak sampai selesai</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 2: 3 PAIN POINTS (240f) ====================
const PAIN_ITEMS = [
  {
    num: '01',
    title: 'Dicari di Google, Tidak Muncul',
    desc: 'Calon pelanggan cek reputasi di Google sebelum transfer. Tanpa website resmi, bisnis terlihat kurang meyakinkan.',
    delay: 18,
  },
  {
    num: '02',
    title: 'Admin Capek Jawab Hal yang Sama',
    desc: 'Harga, lokasi, hingga katalog produk harus dikirim manual lewat chat satu per satu setiap hari.',
    delay: 64,
  },
  {
    num: '03',
    title: 'Kalah Profesional dari Kompetitor',
    desc: 'Saat pembeli membandingkan 2 usaha sejenis, bisnis dengan profil website rapi lebih cepat dipilih.',
    delay: 110,
  },
];

const EduAct2Problems: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headOp = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: 'clamp' });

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
        <div style={{ opacity: headOp }}>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#FCA5A5', marginBottom: 14 }}>
            Masalah yang Sering Terjadi
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.16, letterSpacing: '-0.025em', color: REELS_COLORS.white }}>
            Kenapa Banyak Lead
            <br />
            Berhenti di Tengah?
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {PAIN_ITEMS.map((item) => {
            const p = spring({ frame: Math.max(0, frame - item.delay), fps, config: { damping: 19, stiffness: 170 } });
            const x = interpolate(p, [0, 1], [84, 0]);
            const op = interpolate(frame, [item.delay, item.delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

            return (
              <div
                key={item.num}
                style={{
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1.5px solid rgba(147, 197, 253, 0.22)',
                  borderRadius: 26,
                  padding: '34px 36px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 26,
                  opacity: op,
                  transform: `translateX(${x}px)`,
                }}
              >
                <div
                  style={{
                    width: 66,
                    height: 66,
                    borderRadius: 18,
                    background: 'rgba(239, 68, 68, 0.16)',
                    border: '1.5px solid rgba(252, 165, 165, 0.35)',
                    color: '#FCA5A5',
                    fontFamily: REELS_HEADING_FONT,
                    fontWeight: 800,
                    fontSize: 26,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {item.num}
                </div>
                <div>
                  <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 33, color: REELS_COLORS.white, lineHeight: 1.24 }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 24, lineHeight: 1.48, color: REELS_COLORS.inkLight, marginTop: 10 }}>
                    {item.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 22, fontWeight: 600, color: REELS_COLORS.blueSoft, borderTop: '1.5px solid rgba(147,197,253,0.18)', paddingTop: 24, display: 'flex', justifyContent: 'space-between' }}>
          <span>Pernah mengalami salah satunya?</span>
          <span>www.taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 3: SOLUTION + PRICE ANCHOR (240f) ====================
const SOLUTIONS = [
  { title: 'Tampil Resmi di Google & Maps', sub: 'Nama usaha mudah ditemukan & langsung meningkatkan kredibilitas.', delay: 20 },
  { title: 'Katalog & Harga Aktif 24 Jam', sub: 'Calon pelanggan baca info lengkap kapan saja sebelum chat.', delay: 56 },
  { title: 'Tombol Langsung ke WhatsApp', sub: 'Begitu cocok, pengunjung tinggal satu klik untuk konsultasi.', delay: 92 },
];

const EduAct3Solution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const priceSpring = spring({ frame: Math.max(0, frame - 134), fps, config: { damping: 18, stiffness: 165 } });
  const priceScale = interpolate(priceSpring, [0, 1], [0.92, 1]);
  const priceOp = interpolate(frame, [132, 150], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.emerald, marginBottom: 14 }}>
            Solusi Lebih Cerdas
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.15, letterSpacing: '-0.025em', color: REELS_COLORS.navy }}>
            Dengan Website Resmi,
            <br />
            Bisnis Siap 24 Jam.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {SOLUTIONS.map((s) => {
            const p = spring({ frame: Math.max(0, frame - s.delay), fps, config: { damping: 19, stiffness: 175 } });
            const y = interpolate(p, [0, 1], [46, 0]);
            const op = interpolate(frame, [s.delay, s.delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div
                key={s.title}
                style={{
                  background: REELS_COLORS.white,
                  border: `1.5px solid ${REELS_COLORS.iceBorder}`,
                  borderRadius: 24,
                  padding: '30px 34px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 22,
                  boxShadow: '0 10px 26px rgba(11, 34, 73, 0.05)',
                  opacity: op,
                  transform: `translateY(${y}px)`,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: REELS_COLORS.emerald,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: 4,
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 32, color: REELS_COLORS.navy }}>{s.title}</div>
                  <div style={{ fontSize: 23, lineHeight: 1.45, color: REELS_COLORS.inkMuted, marginTop: 6 }}>{s.sub}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Price Anchor Strip */}
        <div
          style={{
            background: `linear-gradient(140deg, ${REELS_COLORS.navy} 0%, ${REELS_COLORS.navyMid} 100%)`,
            borderRadius: 28,
            padding: '34px 40px',
            color: REELS_COLORS.white,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 20px 44px rgba(11, 34, 73, 0.22)',
            opacity: priceOp,
            transform: `scale(${priceScale})`,
          }}
        >
          <div>
            <div style={{ fontSize: 21, fontWeight: 600, color: REELS_COLORS.blueSoft }}>Terima Beres • Domain &amp; Server 1 Thn</div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 44, marginTop: 4 }}>Mulai Rp750.000</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 21, color: '#DBEAFE', fontWeight: 600 }}>Estimasi</div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 28, color: REELS_COLORS.emeraldSoft }}>3–5 Hari</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 4: LIVE MOBILE PROOF (216f) ====================
const EduAct4Proof: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneSpring = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 155 } });
  const phoneY = interpolate(phoneSpring, [0, 1], [110, 0]);
  const scrollY = interpolate(frame, [38, 196], [0, -760], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 48%, ${REELS_COLORS.navyDeep} 100%)`,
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
          alignItems: 'center',
        }}
      >
        <div style={{ width: '100%' }}>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.blueSoft, marginBottom: 12 }}>
            Cepat &amp; Rapi di Layar HP
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.15, color: REELS_COLORS.white }}>
            Tampilan Profesional
            <br />
            <span style={{ color: REELS_COLORS.blueBright }}>Siap Jualan.</span>
          </div>
        </div>

        {/* Centered Live Scrolling Phone */}
        <div
          style={{
            width: 420,
            height: 760,
            borderRadius: 54,
            padding: 13,
            background: '#08152C',
            border: '2.5px solid rgba(147, 197, 253, 0.42)',
            boxShadow: '0 36px 80px rgba(2, 8, 22, 0.65)',
            transform: `translateY(${phoneY}px)`,
          }}
        >
          <div style={{ width: '100%', height: '100%', borderRadius: 42, overflow: 'hidden', background: REELS_COLORS.navy, position: 'relative' }}>
            <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', width: 96, height: 22, borderRadius: 999, background: '#050D1C', zIndex: 5 }} />
            <Img src={staticFile('site-mobile-capture.png')} style={{ width: '100%', height: 'auto', display: 'block', transform: `translateY(${scrollY}px)` }} />
          </div>
        </div>

        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', borderTop: '1.5px solid rgba(147,197,253,0.2)', paddingTop: 24, fontSize: 23, fontWeight: 600, color: '#DBEAFE' }}>
          <span>DP 50% Aman</span>
          <span>100% Hak Milik</span>
          <span>Garansi 30 Hari</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 5: STUDIO OUTRO (186f) ====================
const EduAct5Outro: React.FC = () => {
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
        <div
          style={{
            background: REELS_COLORS.white,
            borderRadius: 36,
            padding: '60px 50px',
            textAlign: 'center',
            boxShadow: '0 32px 80px rgba(2, 8, 22, 0.48)',
            opacity: cardOp,
            transform: `scale(${cardScale})`,
          }}
        >
          <div style={{ width: 118, height: 118, borderRadius: 28, overflow: 'hidden', margin: '0 auto 30px auto', background: REELS_COLORS.ice, boxShadow: '0 12px 28px rgba(11,34,73,0.16)' }}>
            <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 50, lineHeight: 1.18, letterSpacing: '-0.025em', color: REELS_COLORS.navy }}>
            Saatnya Bisnis Anda
            <br />
            Lebih Meyakinkan.
          </div>

          <p style={{ fontSize: 26, lineHeight: 1.5, color: REELS_COLORS.inkMuted, marginTop: 18, marginBottom: 38 }}>
            Konsultasi kebutuhan website bisnis Anda gratis bersama tim Taktis Digital.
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

          <div
            style={{
              marginTop: 38,
              padding: '26px 34px',
              borderRadius: 999,
              background: `linear-gradient(135deg, ${REELS_COLORS.navy} 0%, ${REELS_COLORS.navyMid} 100%)`,
              color: REELS_COLORS.white,
              fontFamily: REELS_HEADING_FONT,
              fontWeight: 800,
              fontSize: 29,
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

// Total duration = (150 + 240 + 240 + 216 + 186) - (4 * 18) = 1032 - 72 = 960 frames (16.0s @ 60fps)
const T = 18;

export const TaktisReelsEdukasi: React.FC = () => {
  const { durationInFrames } = useVideoConfig();

  const whooshFrames = [132, 354, 576, 774];
  const popFrames = [168, 214, 260, 392, 428, 464];
  const chimeFrames = [506, 868];

  return (
    <AbsoluteFill style={{ backgroundColor: REELS_COLORS.navyDeep }}>
      <Audio
        src={staticFile('audio/bgm-studio-modern.wav')}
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
          <EduAct1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-bottom' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={240}>
          <EduAct2Problems />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={240}>
          <EduAct3Solution />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-left' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={216}>
          <EduAct4Proof />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={186}>
          <EduAct5Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
