import React from 'react';
import {
  AbsoluteFill,
  Audio,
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

// ==================== ACT 1: NEW YEAR 2027 HOOK (150f) ====================
const NyAct1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const yearSpring = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 18, stiffness: 170 } });
  const lines = [
    { text: 'Tahun Baru 2027,', delay: 14, blue: true },
    { text: 'Saatnya Bisnis', delay: 36, blue: false },
    { text: 'Naik Kelas dengan', delay: 56, blue: false },
    { text: 'Website Resmi.', delay: 76, blue: false },
  ];

  return (
    <AbsoluteFill style={{ background: `linear-gradient(160deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 52%, ${REELS_COLORS.navyDeep} 100%)`, fontFamily: REELS_BODY_FONT, overflow: 'hidden' }}>
      <div style={{ width: '100%', height: '100%', padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 62, height: 62, borderRadius: 16, overflow: 'hidden', background: REELS_COLORS.ice }}>
            <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 28, color: REELS_COLORS.white }}>Taktis Digital</div>
            <div style={{ fontSize: 19, fontWeight: 500, color: REELS_COLORS.blueSoft }}>Resolusi Digital Bisnis 2027</div>
          </div>
        </div>

        <div>
          <div style={{ display: 'inline-block', padding: '10px 24px', borderRadius: 999, background: 'rgba(96, 165, 250, 0.18)', border: '1.5px solid rgba(147, 197, 253, 0.34)', color: REELS_COLORS.blueBright, fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 22, marginBottom: 28, transform: `scale(${interpolate(yearSpring, [0, 1], [0.85, 1])})` }}>
            SELAMAT TAHUN BARU 2027
          </div>

          {lines.map((l) => {
            const p = spring({ frame: Math.max(0, frame - l.delay), fps, config: { damping: 20, stiffness: 185 } });
            const op = interpolate(frame, [l.delay, l.delay + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div key={l.text} style={{ overflow: 'hidden', paddingBottom: 6 }}>
                <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: l.blue ? 86 : 78, lineHeight: 1.12, letterSpacing: '-0.03em', color: l.blue ? REELS_COLORS.blueBright : REELS_COLORS.white, transform: `translateY(${interpolate(p, [0, 1], [95, 0])}px)`, opacity: op }}>
                  {l.text}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.blueSoft, borderTop: '1.5px solid rgba(147,197,253,0.2)', paddingTop: 24, display: 'flex', justifyContent: 'space-between' }}>
          <span>www.taktisdigital.my.id</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 2: 3 TARGET BISNIS 2027 (228f) ====================
const GOALS_2027 = [
  { num: '01', title: 'Tampil Lebih Kredibel', desc: 'Klien perusahaan & UMKM lebih yakin saat bisnis Anda punya alamat website resmi.', delay: 16 },
  { num: '02', title: 'Mudah Ditemukan di Google', desc: 'Siap menerima calon pembeli baru setiap hari tanpa harus menunggu iklan terus-terusan.', delay: 54 },
  { num: '03', title: 'Operasional Lebih Rapi', desc: 'Dari katalog 24 jam hingga sistem kasir, inventaris, dan laporan otomatis.', delay: 92 },
];

const NyAct2Goals: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: `linear-gradient(175deg, ${REELS_COLORS.white} 0%, ${REELS_COLORS.ice} 100%)`, fontFamily: REELS_BODY_FONT, overflow: 'hidden' }}>
      <div style={{ width: '100%', height: '100%', padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.blueAccent, marginBottom: 12 }}>
            Upgrade Digital 2027
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.15, color: REELS_COLORS.navy }}>
            3 Target Penting
            <br />
            untuk Usaha Anda.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {GOALS_2027.map((g) => {
            const p = spring({ frame: Math.max(0, frame - g.delay), fps, config: { damping: 19, stiffness: 170 } });
            const op = interpolate(frame, [g.delay, g.delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div key={g.num} style={{ background: REELS_COLORS.white, border: `1.5px solid ${REELS_COLORS.iceBorder}`, borderRadius: 26, padding: '32px 34px', display: 'flex', alignItems: 'flex-start', gap: 24, boxShadow: '0 10px 26px rgba(11,34,73,0.06)', opacity: op, transform: `translateX(${interpolate(p, [0, 1], [70, 0])}px)` }}>
                <div style={{ width: 62, height: 62, borderRadius: 18, background: REELS_COLORS.navy, color: '#fff', fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{g.num}</div>
                <div>
                  <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 32, color: REELS_COLORS.navy }}>{g.title}</div>
                  <div style={{ fontSize: 23, lineHeight: 1.48, color: REELS_COLORS.inkMuted, marginTop: 6 }}>{g.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between' }}>
          <span>Mulai langkah pertama di awal tahun</span>
          <span style={{ color: REELS_COLORS.navy }}>taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 3: OPEN SLOT JANUARI 2027 (240f) ====================
const NyAct3Packages: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pkgs = [
    { name: 'Paket Starter', sub: 'Landing Page UMKM • 3–5 Hari', price: 'Rp750rb', delay: 16, featured: false },
    { name: 'Paket Business', sub: 'Company Profile + SEO • 7–14 Hari', price: 'Rp2 Juta', delay: 48, featured: true },
    { name: 'Paket Custom', sub: 'Web App & Sistem IT • 3–6 Minggu', price: 'Rp5 Juta', delay: 80, featured: false },
  ];

  return (
    <AbsoluteFill style={{ background: `linear-gradient(160deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 52%, ${REELS_COLORS.navyDeep} 100%)`, fontFamily: REELS_BODY_FONT, overflow: 'hidden' }}>
      <div style={{ width: '100%', height: '100%', padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.emeraldSoft, marginBottom: 12 }}>
            Open Slot Proyek Januari 2027
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.15, color: REELS_COLORS.white }}>
            Pilih Paket Sesuai
            <br />
            <span style={{ color: REELS_COLORS.blueBright }}>Skala Bisnis Anda.</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {pkgs.map((pk) => {
            const p = spring({ frame: Math.max(0, frame - pk.delay), fps, config: { damping: 18, stiffness: 165 } });
            const op = interpolate(frame, [pk.delay, pk.delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div
                key={pk.name}
                style={{
                  background: pk.featured ? REELS_COLORS.white : 'rgba(255,255,255,0.07)',
                  border: pk.featured ? `2px solid ${REELS_COLORS.blueBright}` : '1.5px solid rgba(147,197,253,0.24)',
                  borderRadius: 28,
                  padding: '36px 38px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  opacity: op,
                  transform: `translateY(${interpolate(p, [0, 1], [44, 0])}px)`,
                }}
              >
                <div>
                  <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 34, color: pk.featured ? REELS_COLORS.navy : REELS_COLORS.white }}>{pk.name}</div>
                  <div style={{ fontSize: 22, color: pk.featured ? REELS_COLORS.inkMuted : REELS_COLORS.inkLight, marginTop: 6 }}>{pk.sub}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 18, fontWeight: 600, color: pk.featured ? REELS_COLORS.inkMuted : REELS_COLORS.blueSoft }}>Mulai</div>
                  <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 42, color: pk.featured ? REELS_COLORS.blueAccent : REELS_COLORS.white }}>{pk.price}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.blueSoft, display: 'flex', justifyContent: 'space-between' }}>
          <span>DP 50% Aman • 100% Hak Milik</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 4: OUTRO (216f) ====================
const NyAct4Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardSpring = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 18, stiffness: 165 } });
  const btnPulse = frame >= 84 && frame <= 114 ? 1 + 0.04 * Math.sin(((frame - 84) / 30) * Math.PI) : 1;

  return (
    <AbsoluteFill style={{ background: `linear-gradient(155deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 52%, ${REELS_COLORS.navyDeep} 100%)`, fontFamily: REELS_BODY_FONT, overflow: 'hidden' }}>
      <div style={{ width: '100%', height: '100%', padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ background: REELS_COLORS.white, borderRadius: 36, padding: '60px 50px', textAlign: 'center', boxShadow: '0 32px 80px rgba(2,8,22,0.48)', transform: `scale(${interpolate(cardSpring, [0, 1], [0.92, 1])})`, opacity: interpolate(frame, [4, 20], [0, 1], { extrapolateRight: 'clamp' }) }}>
          <div style={{ width: 118, height: 118, borderRadius: 28, overflow: 'hidden', margin: '0 auto 30px auto', background: REELS_COLORS.ice, boxShadow: '0 12px 28px rgba(11,34,73,0.16)' }}>
            <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 50, lineHeight: 1.18, color: REELS_COLORS.navy }}>
            Mulai Tahun 2027 dengan
            <br />
            Website Profesional.
          </div>
          <p style={{ fontSize: 26, lineHeight: 1.5, color: REELS_COLORS.inkMuted, marginTop: 18, marginBottom: 38 }}>
            Konsultasi gratis rencana website atau sistem IT bisnis Anda hari ini.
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
            Booking Slot Januari via WA &#8594;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Total = (150 + 228 + 240 + 216) - (3 * 18) = 834 - 54 = 780 frames (13.0s snappy New Year Reel @ 60fps!)
const T = 18;

export const TaktisReels2027: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const whooshFrames = [132, 342, 564];
  const popFrames = [148, 186, 224, 358, 390, 422];
  const chimeFrames = [422, 660];

  return (
    <AbsoluteFill style={{ backgroundColor: REELS_COLORS.navyDeep }}>
      <Audio
        src={staticFile('audio/bgm-studio-upbeat.wav')}
        volume={(f) => interpolate(f, [0, 12, durationInFrames - 45, durationInFrames], [0, 0.52, 0.52, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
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
        <TransitionSeries.Sequence durationInFrames={150}><NyAct1Hook /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-bottom' })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={228}><NyAct2Goals /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={240}><NyAct3Packages /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={216}><NyAct4Outro /></TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
