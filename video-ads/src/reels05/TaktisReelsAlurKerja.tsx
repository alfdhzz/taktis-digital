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

// ==================== ACT 1: HOOK (150f) ====================
const FlowAct1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lines = [
    { text: 'Pengen Punya', delay: 4, blue: false },
    { text: 'Website Bisnis,', delay: 24, blue: false },
    { text: 'Tapi Nggak', delay: 44, blue: false },
    { text: 'Paham IT?', delay: 66, blue: true },
  ];

  const badgeSpring = spring({ frame: Math.max(0, frame - 88), fps, config: { damping: 18, stiffness: 170 } });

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
            <div style={{ fontSize: 19, fontWeight: 500, color: REELS_COLORS.inkMuted }}>Terima Beres Tanpa Ribet</div>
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
                    fontSize: l.blue ? 94 : 84,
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

          <div
            style={{
              marginTop: 42,
              display: 'inline-block',
              padding: '22px 36px',
              borderRadius: 22,
              background: REELS_COLORS.navy,
              color: REELS_COLORS.white,
              fontFamily: REELS_HEADING_FONT,
              fontWeight: 700,
              fontSize: 32,
              boxShadow: '0 16px 36px rgba(11, 34, 73, 0.2)',
              opacity: interpolate(frame, [88, 104], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
              transform: `scale(${interpolate(badgeSpring, [0, 1], [0.9, 1])})`,
            }}
          >
            Tenang, semuanya kami siapkan terima beres.
          </div>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between', borderTop: `1.5px solid ${REELS_COLORS.iceBorder}`, paddingTop: 24 }}>
          <span>www.taktisdigital.my.id</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 2: 3 BAHAN DARI KLIEN (228f) ====================
const CLIENT_PREP = [
  {
    num: '01',
    title: 'Logo & Nama Usaha',
    desc: 'Belum punya logo? Kami tetap bantu buatkan tampilan nama brand yang rapi.',
    delay: 18,
  },
  {
    num: '02',
    title: 'Profil Singkat & Layanan',
    desc: 'Cukup kirim poin-poin usaha via chat WA. Kalimat website kami bantu rapikan.',
    delay: 56,
  },
  {
    num: '03',
    title: 'Foto Produk atau Kegiatan',
    desc: 'Foto asli dari kamera HP pun cukup—akan kami tata agar tampil bersih.',
    delay: 94,
  },
];

const FlowAct2Prep: React.FC = () => {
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
            Bahan dari Klien
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 62, lineHeight: 1.14, letterSpacing: '-0.025em', color: REELS_COLORS.white }}>
            Anda Cukup Kirim
            <br />
            <span style={{ color: REELS_COLORS.blueBright }}>3 Bahan Ini Saja.</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          {CLIENT_PREP.map((item) => {
            const p = spring({ frame: Math.max(0, frame - item.delay), fps, config: { damping: 19, stiffness: 170 } });
            const x = interpolate(p, [0, 1], [86, 0]);
            const op = interpolate(frame, [item.delay, item.delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div
                key={item.num}
                style={{
                  background: 'rgba(255, 255, 255, 0.07)',
                  border: '1.5px solid rgba(147, 197, 253, 0.24)',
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
                    background: REELS_COLORS.blueAccent,
                    color: REELS_COLORS.white,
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
                  <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 34, color: REELS_COLORS.white }}>{item.title}</div>
                  <div style={{ fontSize: 24, lineHeight: 1.48, color: REELS_COLORS.inkLight, marginTop: 8 }}>{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.emeraldSoft, borderTop: '1.5px solid rgba(147,197,253,0.2)', paddingTop: 24, display: 'flex', justifyContent: 'space-between' }}>
          <span>Domain, server &amp; keamanan SSL kami yang urus</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 3: 4 LANGKAH KERJA (240f) ====================
const STEPS = [
  { num: '1', title: 'Konsultasi Gratis via WA', desc: 'Diskusi kebutuhan usaha & pilih paket paling pas.', delay: 16 },
  { num: '2', title: 'DP 50% & Kirim Bahan', desc: 'Proyek langsung dikerjakan setelah kesepakatan.', delay: 50 },
  { num: '3', title: 'Pengerjaan & Revisi', desc: 'Anda cek hasil preview & revisi sampai cocok.', delay: 84 },
  { num: '4', title: 'Pelunasan & Website Online', desc: 'Website resmi aktif dengan garansi teknis.', delay: 118 },
];

const FlowAct3Steps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barPct = interpolate(frame, [16, 150], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
            Alur Kerja Jelas
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.15, letterSpacing: '-0.025em', color: REELS_COLORS.navy }}>
            4 Langkah Mudah
            <br />
            Sampai Online.
          </div>
        </div>

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 22 }}>
          {/* Vertical connecting progress line */}
          <div style={{ position: 'absolute', left: 56, top: 44, width: 4, height: 590, background: REELS_COLORS.iceBorder, borderRadius: 99 }} />
          <div
            style={{
              position: 'absolute',
              left: 56,
              top: 44,
              width: 4,
              height: 590 * barPct,
              background: `linear-gradient(180deg, ${REELS_COLORS.blueAccent} 0%, ${REELS_COLORS.emerald} 100%)`,
              borderRadius: 99,
            }}
          />

          {STEPS.map((s) => {
            const p = spring({ frame: Math.max(0, frame - s.delay), fps, config: { damping: 19, stiffness: 175 } });
            const y = interpolate(p, [0, 1], [40, 0]);
            const op = interpolate(frame, [s.delay, s.delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div
                key={s.num}
                style={{
                  background: REELS_COLORS.white,
                  border: `1.5px solid ${REELS_COLORS.iceBorder}`,
                  borderRadius: 24,
                  padding: '26px 30px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                  boxShadow: '0 10px 26px rgba(11, 34, 73, 0.05)',
                  opacity: op,
                  transform: `translateY(${y}px)`,
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: s.num === '4' ? REELS_COLORS.emerald : REELS_COLORS.navy,
                    color: REELS_COLORS.white,
                    fontFamily: REELS_HEADING_FONT,
                    fontWeight: 800,
                    fontSize: 26,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {s.num}
                </div>
                <div>
                  <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 30, color: REELS_COLORS.navy }}>{s.title}</div>
                  <div style={{ fontSize: 22, color: REELS_COLORS.inkMuted, marginTop: 4 }}>{s.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between' }}>
          <span>Estimasi mulai 3–5 hari kerja</span>
          <span style={{ color: REELS_COLORS.navy }}>taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 4: PEMBAYARAN AMAN 50/50 (228f) ====================
const FlowAct4Payment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 18, stiffness: 165 } });
  const p2 = spring({ frame: Math.max(0, frame - 48), fps, config: { damping: 18, stiffness: 165 } });
  const p3 = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 18, stiffness: 165 } });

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
            Skema Transparan
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 62, lineHeight: 1.14, color: REELS_COLORS.white }}>
            Pembayaran Aman,
            <br />
            <span style={{ color: REELS_COLORS.emeraldSoft }}>Tidak Bayar Penuh di Awal.</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1.5px solid rgba(147,197,253,0.26)',
              borderRadius: 28,
              padding: '38px 40px',
              display: 'flex',
              alignItems: 'center',
              gap: 30,
              transform: `scale(${interpolate(p1, [0, 1], [0.9, 1])})`,
              opacity: interpolate(frame, [14, 28], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}
          >
            <div style={{ width: 124, height: 124, borderRadius: 28, background: REELS_COLORS.blueAccent, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#fff', fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 40 }}>
              50%
              <span style={{ fontSize: 16, fontWeight: 700, opacity: 0.9 }}>DP AWAL</span>
            </div>
            <div>
              <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 34, color: '#fff' }}>Saat Proyek Dimulai</div>
              <div style={{ fontSize: 24, lineHeight: 1.48, color: REELS_COLORS.inkLight, marginTop: 8 }}>Setup domain, server, dan pembangunan desain website Anda.</div>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1.5px solid rgba(52,211,153,0.34)',
              borderRadius: 28,
              padding: '38px 40px',
              display: 'flex',
              alignItems: 'center',
              gap: 30,
              transform: `scale(${interpolate(p2, [0, 1], [0.9, 1])})`,
              opacity: interpolate(frame, [48, 62], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}
          >
            <div style={{ width: 124, height: 124, borderRadius: 28, background: REELS_COLORS.emerald, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#fff', fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 40 }}>
              50%
              <span style={{ fontSize: 15, fontWeight: 700, opacity: 0.9 }}>PELUNASAN</span>
            </div>
            <div>
              <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 34, color: '#fff' }}>Setelah Website Siap Online</div>
              <div style={{ fontSize: 24, lineHeight: 1.48, color: REELS_COLORS.inkLight, marginTop: 8 }}>Anda cek hasilnya dulu sampai puas, baru pelunasan &amp; serah terima penuh.</div>
            </div>
          </div>

          <div
            style={{
              background: REELS_COLORS.white,
              borderRadius: 24,
              padding: '28px 36px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              color: REELS_COLORS.navy,
              transform: `translateY(${interpolate(p3, [0, 1], [30, 0])}px)`,
              opacity: interpolate(frame, [90, 106], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            }}
          >
            <span style={{ fontSize: 25, fontWeight: 600 }}>Paket Website Mulai</span>
            <span style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 40, color: REELS_COLORS.blueAccent }}>Rp750.000</span>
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
const FlowAct5Outro: React.FC = () => {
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
            Bikin Website Tanpa
            <br />
            Ribet Urus Teknis.
          </div>
          <p style={{ fontSize: 26, lineHeight: 1.5, color: REELS_COLORS.inkMuted, marginTop: 18, marginBottom: 38 }}>
            Chat kami sekarang untuk konsultasi gratis &amp; estimasi proyek Anda.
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
            Konsultasi Gratis via WA &#8594;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Total = (150 + 228 + 240 + 228 + 186) - (4 * 18) = 1032 - 72 = 960 frames (16.0s @ 60fps)
const T = 18;

export const TaktisReelsAlurKerja: React.FC = () => {
  const { durationInFrames } = useVideoConfig();

  const whooshFrames = [132, 342, 564, 774];
  const popFrames = [150, 188, 226, 358, 392, 426, 460];
  const chimeFrames = [654, 868];

  return (
    <AbsoluteFill style={{ backgroundColor: REELS_COLORS.navyDeep }}>
      <Audio
        src={staticFile('audio/bgm-studio-breeze.wav')}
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
          <FlowAct1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-bottom' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={228}>
          <FlowAct2Prep />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={240}>
          <FlowAct3Steps />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-left' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={228}>
          <FlowAct4Payment />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={186}>
          <FlowAct5Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
