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

// ==================== ACT 1: HOOK UMKM 750RB (150f) ====================
const StarterAct1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lines = [
    { text: 'Punya Usaha', delay: 4, blue: false },
    { text: 'UMKM?', delay: 22, blue: false },
    { text: 'Bikin Website', delay: 42, blue: false },
    { text: 'Mulai Rp750rb.', delay: 64, blue: true },
  ];

  const subOp = interpolate(frame, [88, 108], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 62, height: 62, borderRadius: 16, overflow: 'hidden', background: REELS_COLORS.ice, boxShadow: '0 8px 20px rgba(11,34,73,0.12)' }}>
            <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 28, color: REELS_COLORS.navy }}>Taktis Digital</div>
            <div style={{ fontSize: 19, fontWeight: 500, color: REELS_COLORS.inkMuted }}>Paket Starter — Landing Page</div>
          </div>
        </div>

        <div>
          {lines.map((l) => {
            const p = spring({ frame: Math.max(0, frame - l.delay), fps, config: { damping: 20, stiffness: 185 } });
            const y = interpolate(p, [0, 1], [100, 0]);
            const op = interpolate(frame, [l.delay, l.delay + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div key={l.text} style={{ overflow: 'hidden', paddingBottom: 6 }}>
                <div
                  style={{
                    fontFamily: REELS_HEADING_FONT,
                    fontWeight: 800,
                    fontSize: l.blue ? 92 : 84,
                    lineHeight: 1.1,
                    letterSpacing: '-0.03em',
                    color: l.blue ? REELS_COLORS.blueAccent : REELS_COLORS.navy,
                    transform: `translateY(${y}px)`,
                    opacity: op,
                  }}
                >
                  {l.text}
                </div>
              </div>
            );
          })}

          <p style={{ marginTop: 36, fontSize: 32, lineHeight: 1.5, fontWeight: 500, color: REELS_COLORS.inkMuted, opacity: subOp }}>
            Sudah termasuk domain, server aktif 1 tahun, dan tombol langsung ke WhatsApp. Selesai 3–5 hari kerja.
          </p>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between', borderTop: `1.5px solid ${REELS_COLORS.iceBorder}`, paddingTop: 24 }}>
          <span>www.taktisdigital.my.id</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 2: COCOK UNTUK USAHA APA SAJA (228f) ====================
const SECTORS = [
  { num: '01', title: 'Kuliner & Kafe', desc: 'Menu digital, foto produk, jam buka & tombol pesan WA.', delay: 14 },
  { num: '02', title: 'Jasa & Bengkel', desc: 'Daftar layanan, estimasi harga & lokasi Google Maps.', delay: 42 },
  { num: '03', title: 'Produk & Fashion', desc: 'Katalog produk rapi, promo unggulan & order cepat.', delay: 70 },
  { num: '04', title: 'Klinik & Praktik', desc: 'Profil tenaga ahli, jadwal praktik & booking WA.', delay: 98 },
];

const StarterAct2Sectors: React.FC = () => {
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
            Cocok untuk Berbagai Usaha
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.15, color: REELS_COLORS.white }}>
            Usaha Anda Tampil
            <br />
            <span style={{ color: REELS_COLORS.blueBright }}>Lebih Dipercaya.</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {SECTORS.map((s) => {
            const p = spring({ frame: Math.max(0, frame - s.delay), fps, config: { damping: 18, stiffness: 170 } });
            const scale = interpolate(p, [0, 1], [0.88, 1]);
            const op = interpolate(frame, [s.delay, s.delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div
                key={s.num}
                style={{
                  background: 'rgba(255, 255, 255, 0.07)',
                  border: '1.5px solid rgba(147, 197, 253, 0.24)',
                  borderRadius: 28,
                  padding: '34px 30px',
                  opacity: op,
                  transform: `scale(${scale})`,
                }}
              >
                <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 24, color: REELS_COLORS.blueBright, marginBottom: 12 }}>{s.num}</div>
                <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 31, color: REELS_COLORS.white }}>{s.title}</div>
                <div style={{ fontSize: 22, lineHeight: 1.48, color: REELS_COLORS.inkLight, marginTop: 12 }}>{s.desc}</div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.blueSoft, borderTop: '1.5px solid rgba(147,197,253,0.2)', paddingTop: 24, display: 'flex', justifyContent: 'space-between' }}>
          <span>Bisa untuk promosi produk &amp; profil usaha baru</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 3: MOBILE DEMO + KEY SPECS (240f) ====================
const StarterAct3Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneSpring = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 155 } });
  const scrollY = interpolate(frame, [34, 218], [0, -760], { easing: Easing.inOut(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const pills = [
    { txt: '1 Halaman Lengkap & Rapi', delay: 24 },
    { txt: 'Gratis Domain & Server 1 Thn', delay: 56 },
    { txt: 'Tombol Langsung ke WA & IG', delay: 88 },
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
            Ringan &amp; Mobile-Friendly
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 56, lineHeight: 1.15, color: REELS_COLORS.navy }}>
            Nyaman Dibuka dari
            <br />
            HP Calon Pembeli.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          {/* Left Phone */}
          <div
            style={{
              width: 370,
              height: 690,
              borderRadius: 48,
              padding: 11,
              background: '#08152C',
              border: `2px solid ${REELS_COLORS.iceBorder}`,
              boxShadow: '0 26px 60px rgba(11, 34, 73, 0.2)',
              flexShrink: 0,
              transform: `translateY(${interpolate(phoneSpring, [0, 1], [80, 0])}px)`,
            }}
          >
            <div style={{ width: '100%', height: '100%', borderRadius: 38, overflow: 'hidden', background: REELS_COLORS.navy, position: 'relative' }}>
              <Img src={staticFile('site-mobile-capture.png')} style={{ width: '100%', height: 'auto', display: 'block', transform: `translateY(${scrollY}px)` }} />
            </div>
          </div>

          {/* Right Clean Callouts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22, flex: 1 }}>
            {pills.map((pl) => {
              const p = spring({ frame: Math.max(0, frame - pl.delay), fps, config: { damping: 18, stiffness: 170 } });
              const op = interpolate(frame, [pl.delay, pl.delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
              return (
                <div
                  key={pl.txt}
                  style={{
                    background: REELS_COLORS.white,
                    border: `1.5px solid ${REELS_COLORS.iceBorder}`,
                    borderRadius: 22,
                    padding: '26px 26px',
                    boxShadow: '0 10px 26px rgba(11, 34, 73, 0.06)',
                    opacity: op,
                    transform: `translateX(${interpolate(p, [0, 1], [50, 0])}px)`,
                  }}
                >
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: REELS_COLORS.emerald, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 27, color: REELS_COLORS.navy, lineHeight: 1.28 }}>{pl.txt}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between' }}>
          <span>Loading cepat &amp; ringan diakses</span>
          <span style={{ color: REELS_COLORS.navy }}>taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 4: PAKET STARTER SUMMARY (228f) ====================
const StarterAct4Offer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 165 } });
  const specs = [
    '1 Halaman Landing Page lengkap & responsif',
    'Gratis domain (.my.id / .com) & server 1 tahun',
    'Selesai dalam 3–5 hari kerja + 2x revisi',
    'DP 50% aman — pelunasan setelah online',
  ];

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
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: REELS_COLORS.emeraldSoft, marginBottom: 12 }}>
            Harga Ramah UMKM
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.15, color: REELS_COLORS.white }}>
            Paket Starter —
            <br />
            Landing Page.
          </div>
        </div>

        <div>
          <div
            style={{
              background: REELS_COLORS.white,
              borderRadius: 30,
              padding: '42px 44px',
              color: REELS_COLORS.navy,
              boxShadow: '0 24px 56px rgba(2, 8, 22, 0.45)',
              transform: `scale(${interpolate(cardSpring, [0, 1], [0.92, 1])})`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 600, color: REELS_COLORS.inkMuted }}>Estimasi Investasi</div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 68, color: REELS_COLORS.navy, marginTop: 4 }}>Mulai Rp750.000</div>
            <div style={{ fontSize: 24, color: REELS_COLORS.blueAccent, fontWeight: 700, marginTop: 8 }}>Selesai 3–5 Hari Kerja • Terima Beres</div>
          </div>

          <div
            style={{
              marginTop: 28,
              background: 'rgba(255, 255, 255, 0.07)',
              border: '1.5px solid rgba(147, 197, 253, 0.24)',
              borderRadius: 28,
              padding: '36px 38px',
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
            }}
          >
            {specs.map((spec, idx) => {
              const d = 34 + idx * 18;
              const op = interpolate(frame, [d, d + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
              return (
                <div key={spec} style={{ display: 'flex', alignItems: 'center', gap: 18, opacity: op }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: REELS_COLORS.emerald, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span style={{ fontSize: 26, fontWeight: 500, color: REELS_COLORS.white }}>{spec}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ fontSize: 22, fontWeight: 600, color: REELS_COLORS.blueSoft, display: 'flex', justifyContent: 'space-between' }}>
          <span>100% Hak Milik • Garansi 30 Hari</span>
          <span>www.taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 5: OUTRO (186f) ====================
const StarterAct5Outro: React.FC = () => {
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
            Wujudkan Website UMKM
            <br />
            Anda Minggu Ini.
          </div>
          <p style={{ fontSize: 26, lineHeight: 1.5, color: REELS_COLORS.inkMuted, marginTop: 18, marginBottom: 38 }}>
            Konsultasi gratis &amp; mulai proyek website usaha Anda bersama Taktis Digital.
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
            Pilih Paket Starter via WA &#8594;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Total = (150 + 228 + 240 + 228 + 186) - (4 * 18) = 960 frames (16.0s @ 60fps)
const T = 18;

export const TaktisReelsStarter: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const whooshFrames = [132, 342, 564, 774];
  const popFrames = [64, 150, 178, 206, 234];
  const chimeFrames = [582, 868];

  return (
    <AbsoluteFill style={{ backgroundColor: REELS_COLORS.navyDeep }}>
      <Audio
        src={staticFile('audio/bgm-studio-spark.wav')}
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
        <TransitionSeries.Sequence durationInFrames={150}><StarterAct1Hook /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-bottom' })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={228}><StarterAct2Sectors /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={240}><StarterAct3Demo /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-left' })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={228}><StarterAct4Offer /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={186}><StarterAct5Outro /></TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
