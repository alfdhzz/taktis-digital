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

// ==================== ACT 1: GOOGLE SEARCH HOOK (150f) ====================
const SeoAct1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const query = 'jasa terpercaya terdekat';
  const typedLen = Math.floor(interpolate(frame, [40, 108], [0, query.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const cursorVis = Math.floor(frame / 15) % 2 === 0;

  const lines = [
    { text: 'Saat Orang Cari', delay: 4, blue: false },
    { text: 'Jasa Anda di Google,', delay: 24, blue: false },
    { text: 'Siapa yang Muncul', delay: 46, blue: false },
    { text: 'Pertama?', delay: 68, blue: true },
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
            <div style={{ fontSize: 19, fontWeight: 500, color: REELS_COLORS.blueSoft }}>Website SEO &amp; Google Ready</div>
          </div>
        </div>

        <div>
          {lines.map((l) => {
            const p = spring({ frame: Math.max(0, frame - l.delay), fps, config: { damping: 20, stiffness: 185 } });
            const op = interpolate(frame, [l.delay, l.delay + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div key={l.text} style={{ overflow: 'hidden', paddingBottom: 6 }}>
                <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: l.blue ? 94 : 76, lineHeight: 1.12, letterSpacing: '-0.03em', color: l.blue ? REELS_COLORS.blueBright : REELS_COLORS.white, transform: `translateY(${interpolate(p, [0, 1], [95, 0])}px)`, opacity: op }}>
                  {l.text}
                </div>
              </div>
            );
          })}

          <div style={{ marginTop: 48, background: 'rgba(255,255,255,0.10)', border: '1.5px solid rgba(147,197,253,0.34)', borderRadius: 999, padding: '24px 34px', display: 'flex', alignItems: 'center', gap: 18 }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={REELS_COLORS.blueBright} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <div style={{ fontSize: 29, fontWeight: 500, color: REELS_COLORS.white }}>
              {query.slice(0, typedLen)}
              <span style={{ opacity: cursorVis ? 1 : 0, color: REELS_COLORS.blueBright }}>|</span>
            </div>
          </div>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.blueSoft, borderTop: '1.5px solid rgba(147,197,253,0.2)', paddingTop: 24, display: 'flex', justifyContent: 'space-between' }}>
          <span>www.taktisdigital.my.id</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 2: SIMULATED GOOGLE RESULT #1 (240f) ====================
const SeoAct2Search: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1 = spring({ frame: Math.max(0, frame - 16), fps, config: { damping: 18, stiffness: 165 } });
  const card2 = spring({ frame: Math.max(0, frame - 54), fps, config: { damping: 18, stiffness: 165 } });
  const badgePop = spring({ frame: Math.max(0, frame - 96), fps, config: { damping: 16, stiffness: 175 } });

  return (
    <AbsoluteFill style={{ background: `linear-gradient(175deg, ${REELS_COLORS.white} 0%, ${REELS_COLORS.ice} 100%)`, fontFamily: REELS_BODY_FONT, overflow: 'hidden' }}>
      <div style={{ width: '100%', height: '100%', padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.blueAccent, marginBottom: 12 }}>
            Tampil Resmi di Google
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.15, color: REELS_COLORS.navy }}>
            Lebih Mudah Dicari
            <br />
            Calon Pelanggan.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          {/* Highlighted Top Organic Result */}
          <div
            style={{
              background: REELS_COLORS.white,
              border: `2px solid ${REELS_COLORS.blueAccent}`,
              borderRadius: 28,
              padding: '38px 38px',
              boxShadow: '0 22px 52px rgba(37, 99, 235, 0.14)',
              transform: `translateY(${interpolate(card1, [0, 1], [60, 0])}px)`,
              opacity: interpolate(frame, [16, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 21, fontWeight: 600, color: '#059669' }}>https://www.bisnisanda.com</span>
              <span style={{ padding: '6px 16px', borderRadius: 999, background: '#DBEAFE', color: REELS_COLORS.navy, fontSize: 18, fontWeight: 700, transform: `scale(${badgePop})` }}>
                Terindeks Google
              </span>
            </div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 34, color: '#1D4ED8', lineHeight: 1.26 }}>
              Nama Usaha Anda — Layanan Resmi &amp; Terpercaya
            </div>
            <div style={{ fontSize: 23, lineHeight: 1.5, color: REELS_COLORS.inkMuted, marginTop: 12 }}>
              Website resmi dengan daftar layanan lengkap, estimasi harga transparan, lokasi Google Maps, dan konsultasi langsung via WhatsApp.
            </div>
          </div>

          {/* Google Maps Card */}
          <div
            style={{
              background: REELS_COLORS.white,
              border: `1.5px solid ${REELS_COLORS.iceBorder}`,
              borderRadius: 26,
              padding: '32px 36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 12px 28px rgba(11, 34, 73, 0.06)',
              transform: `translateY(${interpolate(card2, [0, 1], [50, 0])}px)`,
              opacity: interpolate(frame, [54, 68], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}
          >
            <div>
              <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 30, color: REELS_COLORS.navy }}>Terintegrasi Google Maps</div>
              <div style={{ fontSize: 22, color: REELS_COLORS.inkMuted, marginTop: 6 }}>Alamat kantor, toko, atau klinik langsung ditemukan di peta.</div>
            </div>
            <div style={{ width: 68, height: 68, borderRadius: 20, background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginLeft: 18 }}>
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
          </div>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between' }}>
          <span>Bukan sekadar link bio biasa</span>
          <span style={{ color: REELS_COLORS.navy }}>taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 3: 3 FONDASI SEO PROGRESS BARS (228f) ====================
const SEO_METRICS = [
  { label: 'Kecepatan & Performa Halaman', score: 98, delay: 16 },
  { label: 'Struktur SEO & Meta Tag Rapi', score: 100, delay: 52 },
  { label: 'Keamanan HTTPS (SSL) & Mobile', score: 100, delay: 88 },
];

const SeoAct3Metrics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: `linear-gradient(160deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 52%, ${REELS_COLORS.navyDeep} 100%)`, fontFamily: REELS_BODY_FONT, overflow: 'hidden' }}>
      <div style={{ width: '100%', height: '100%', padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.blueSoft, marginBottom: 14 }}>
            Fondasi Teknis Rapi
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.15, color: REELS_COLORS.white }}>
            3 Hal yang Kami
            <br />
            <span style={{ color: REELS_COLORS.blueBright }}>Siapkan Sejak Awal.</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {SEO_METRICS.map((m) => {
            const p = spring({ frame: Math.max(0, frame - m.delay), fps, config: { damping: 20, stiffness: 120 } });
            const val = Math.round(m.score * p);
            const op = interpolate(frame, [m.delay, m.delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div key={m.label} style={{ background: 'rgba(255,255,255,0.07)', border: '1.5px solid rgba(147,197,253,0.24)', borderRadius: 26, padding: '34px 36px', opacity: op }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
                  <span style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 700, fontSize: 30, color: REELS_COLORS.white }}>{m.label}</span>
                  <span style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 36, color: REELS_COLORS.emeraldSoft }}>{val}%</span>
                </div>
                <div style={{ width: '100%', height: 14, borderRadius: 99, background: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
                  <div style={{ width: `${val}%`, height: '100%', borderRadius: 99, background: `linear-gradient(90deg, ${REELS_COLORS.blueBright} 0%, ${REELS_COLORS.emerald} 100%)` }} />
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.blueSoft, borderTop: '1.5px solid rgba(147,197,253,0.2)', paddingTop: 24, display: 'flex', justifyContent: 'space-between' }}>
          <span>Standar arsitektur Next.js modern</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 4: OFFER ANCHOR (228f) ====================
const SeoAct4Offer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cSpring = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 18, stiffness: 165 } });

  return (
    <AbsoluteFill style={{ background: `linear-gradient(175deg, ${REELS_COLORS.white} 0%, ${REELS_COLORS.ice} 100%)`, fontFamily: REELS_BODY_FONT, overflow: 'hidden' }}>
      <div style={{ width: '100%', height: '100%', padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.blueAccent, marginBottom: 12 }}>
            Siap Ditemukan Online
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.15, color: REELS_COLORS.navy }}>
            Bukan Sekadar Bagus,
            <br />
            Tapi Mudah Dicari.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div style={{ background: `linear-gradient(145deg, ${REELS_COLORS.navy} 0%, ${REELS_COLORS.navyMid} 100%)`, borderRadius: 30, padding: '44px 44px', color: '#fff', boxShadow: '0 22px 48px rgba(11,34,73,0.22)', transform: `scale(${interpolate(cSpring, [0, 1], [0.92, 1])})` }}>
            <div style={{ fontSize: 22, fontWeight: 600, color: REELS_COLORS.blueSoft }}>Paket Business — Company Profile</div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 64, marginTop: 6 }}>Mulai Rp2.000.000</div>
            <div style={{ fontSize: 24, color: '#DBEAFE', marginTop: 10 }}>Sudah termasuk SEO Dasar, Google Maps &amp; Domain .com/.id</div>
          </div>

          <div style={{ background: REELS_COLORS.white, border: `1.5px solid ${REELS_COLORS.iceBorder}`, borderRadius: 26, padding: '34px 38px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 30, color: REELS_COLORS.navy }}>Butuh Landing Page Cepat?</div>
              <div style={{ fontSize: 22, color: REELS_COLORS.inkMuted, marginTop: 4 }}>Paket Starter selesai 3–5 hari kerja</div>
            </div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 36, color: REELS_COLORS.blueAccent }}>Rp750rb</div>
          </div>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between' }}>
          <span>DP 50% Aman • 100% Hak Milik</span>
          <span style={{ color: REELS_COLORS.navy }}>taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 5: OUTRO (186f) ====================
const SeoAct5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardSpring = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 18, stiffness: 165 } });
  const btnPulse = frame >= 76 && frame <= 106 ? 1 + 0.04 * Math.sin(((frame - 76) / 30) * Math.PI) : 1;

  return (
    <AbsoluteFill style={{ background: `linear-gradient(155deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 52%, ${REELS_COLORS.navyDeep} 100%)`, fontFamily: REELS_BODY_FONT, overflow: 'hidden' }}>
      <div style={{ width: '100%', height: '100%', padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ background: REELS_COLORS.white, borderRadius: 36, padding: '60px 50px', textAlign: 'center', boxShadow: '0 32px 80px rgba(2,8,22,0.48)', transform: `scale(${interpolate(cardSpring, [0, 1], [0.92, 1])})`, opacity: interpolate(frame, [4, 20], [0, 1], { extrapolateRight: 'clamp' }) }}>
          <div style={{ width: 118, height: 118, borderRadius: 28, overflow: 'hidden', margin: '0 auto 30px auto', background: REELS_COLORS.ice, boxShadow: '0 12px 28px rgba(11,34,73,0.16)' }}>
            <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 50, lineHeight: 1.18, color: REELS_COLORS.navy }}>
            Bawa Bisnis Anda ke
            <br />
            Pencarian Google.
          </div>
          <p style={{ fontSize: 26, lineHeight: 1.5, color: REELS_COLORS.inkMuted, marginTop: 18, marginBottom: 38 }}>
            Diskusikan kebutuhan website &amp; struktur SEO bisnis Anda bersama kami.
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
            Konsultasi Website via WA &#8594;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Total = (150 + 240 + 228 + 228 + 186) - (4 * 18) = 960 frames (16.0s @ 60fps)
const T = 18;

export const TaktisReelsSEO: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const whooshFrames = [132, 354, 564, 774];
  const popFrames = [68, 148, 370, 406, 442];
  const chimeFrames = [582, 868];

  return (
    <AbsoluteFill style={{ backgroundColor: REELS_COLORS.navyDeep }}>
      <Audio
        src={staticFile('audio/bgm-studio-focus.wav')}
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
        <TransitionSeries.Sequence durationInFrames={150}><SeoAct1Hook /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-bottom' })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={240}><SeoAct2Search /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={228}><SeoAct3Metrics /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-left' })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={228}><SeoAct4Offer /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={186}><SeoAct5Outro /></TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
