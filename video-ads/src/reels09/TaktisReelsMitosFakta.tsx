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

// ==================== ACT 1: MITOS VS FAKTA HOOK (150f) ====================
const MythAct1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tagSpring = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 18, stiffness: 175 } });
  const lines = [
    { text: '3 Mitos Soal', delay: 16, blue: false },
    { text: 'Bikin Website', delay: 36, blue: true },
    { text: 'yang Bikin Bisnis', delay: 56, blue: false },
    { text: 'Telat Berkembang.', delay: 76, blue: false },
  ];

  return (
    <AbsoluteFill style={{ background: `linear-gradient(170deg, ${REELS_COLORS.white} 0%, ${REELS_COLORS.ice} 100%)`, fontFamily: REELS_BODY_FONT, overflow: 'hidden' }}>
      <div style={{ width: '100%', height: '100%', padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 62, height: 62, borderRadius: 16, overflow: 'hidden', background: REELS_COLORS.ice, boxShadow: '0 8px 20px rgba(11,34,73,0.12)' }}>
            <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 28, color: REELS_COLORS.navy }}>Taktis Digital</div>
            <div style={{ fontSize: 19, fontWeight: 500, color: REELS_COLORS.inkMuted }}>Mitos vs Fakta Website</div>
          </div>
        </div>

        <div>
          <div style={{ display: 'inline-flex', gap: 12, marginBottom: 32, transform: `scale(${interpolate(tagSpring, [0, 1], [0.85, 1])})` }}>
            <span style={{ padding: '10px 24px', borderRadius: 999, background: '#FEE2E2', color: '#B91C1C', fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 22 }}>MITOS</span>
            <span style={{ padding: '10px 10px', color: REELS_COLORS.inkMuted, fontWeight: 700, fontSize: 22 }}>vs</span>
            <span style={{ padding: '10px 24px', borderRadius: 999, background: '#D1FAE5', color: '#047857', fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 22 }}>FAKTA</span>
          </div>

          {lines.map((l) => {
            const p = spring({ frame: Math.max(0, frame - l.delay), fps, config: { damping: 20, stiffness: 185 } });
            const op = interpolate(frame, [l.delay, l.delay + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div key={l.text} style={{ overflow: 'hidden', paddingBottom: 6 }}>
                <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: l.blue ? 88 : 80, lineHeight: 1.12, letterSpacing: '-0.03em', color: l.blue ? REELS_COLORS.blueAccent : REELS_COLORS.navy, transform: `translateY(${interpolate(p, [0, 1], [95, 0])}px)`, opacity: op }}>
                  {l.text}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between', borderTop: `1.5px solid ${REELS_COLORS.iceBorder}`, paddingTop: 24 }}>
          <span>Cek fakta sebenarnya</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== REUSABLE MYTH -> FACT CARD SCENE ====================
const MythFactScene: React.FC<{
  theme: 'dark' | 'light';
  num: string;
  myth: string;
  factTitle: string;
  factDesc: string;
  bottomNote: string;
}> = ({ theme, num, myth, factTitle, factDesc, bottomNote }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isDark = theme === 'dark';

  const mythSpring = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 170 } });
  const strikePct = interpolate(frame, [52, 78], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const factSpring = spring({ frame: Math.max(0, frame - 84), fps, config: { damping: 18, stiffness: 165 } });
  const factOp = interpolate(frame, [82, 98], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: isDark
          ? `linear-gradient(160deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 52%, ${REELS_COLORS.navyDeep} 100%)`
          : `linear-gradient(175deg, ${REELS_COLORS.white} 0%, ${REELS_COLORS.ice} 100%)`,
        fontFamily: REELS_BODY_FONT,
        overflow: 'hidden',
      }}
    >
      <div style={{ width: '100%', height: '100%', padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: isDark ? REELS_COLORS.blueSoft : REELS_COLORS.blueAccent }}>
            Mitos vs Fakta #{num}
          </span>
          <span style={{ fontSize: 22, fontWeight: 700, color: isDark ? REELS_COLORS.inkLight : REELS_COLORS.inkMuted }}>{num} / 3</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {/* MYTH CARD */}
          <div
            style={{
              background: isDark ? 'rgba(255,255,255,0.06)' : REELS_COLORS.white,
              border: isDark ? '1.5px solid rgba(252,165,165,0.32)' : '1.5px solid #FECACA',
              borderRadius: 30,
              padding: '40px 42px',
              transform: `translateY(${interpolate(mythSpring, [0, 1], [50, 0])}px)`,
            }}
          >
            <div style={{ display: 'inline-block', padding: '8px 20px', borderRadius: 999, background: isDark ? 'rgba(239,68,68,0.2)' : '#FEE2E2', color: isDark ? '#FCA5A5' : '#B91C1C', fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 20, marginBottom: 20 }}>
              MITOS
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 700, fontSize: 42, lineHeight: 1.28, color: isDark ? '#CBD5E1' : '#64748B' }}>
                &ldquo;{myth}&rdquo;
              </div>
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 6, borderRadius: 99, background: '#EF4444', transform: `scaleX(${strikePct})`, transformOrigin: 'left center' }} />
            </div>
          </div>

          {/* FACT CARD */}
          <div
            style={{
              background: isDark ? REELS_COLORS.white : `linear-gradient(145deg, ${REELS_COLORS.navy} 0%, ${REELS_COLORS.navyMid} 100%)`,
              borderRadius: 32,
              padding: '46px 44px',
              boxShadow: '0 26px 60px rgba(2, 8, 22, 0.25)',
              opacity: factOp,
              transform: `scale(${interpolate(factSpring, [0, 1], [0.92, 1])})`,
            }}
          >
            <div style={{ display: 'inline-block', padding: '8px 22px', borderRadius: 999, background: REELS_COLORS.emerald, color: '#FFFFFF', fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 20, marginBottom: 20 }}>
              FAKTA SEBENARNYA
            </div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 46, lineHeight: 1.2, color: isDark ? REELS_COLORS.navy : REELS_COLORS.white }}>
              {factTitle}
            </div>
            <div style={{ fontSize: 27, lineHeight: 1.5, color: isDark ? REELS_COLORS.inkMuted : REELS_COLORS.inkLight, marginTop: 18 }}>
              {factDesc}
            </div>
          </div>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: isDark ? REELS_COLORS.blueSoft : REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between' }}>
          <span>{bottomNote}</span>
          <span>www.taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 5: OUTRO (186f) ====================
const MythAct5Outro: React.FC = () => {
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
            Masih Ragu? Tanya
            <br />
            Dulu Saja Gratis.
          </div>
          <p style={{ fontSize: 26, lineHeight: 1.5, color: REELS_COLORS.inkMuted, marginTop: 18, marginBottom: 38 }}>
            Konsultasi kebutuhan website bisnis Anda tanpa kewajiban langsung order.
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
            Tanya Tim Kami via WA &#8594;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Total = (150 + 228 + 228 + 240 + 186) - (4 * 18) = 960 frames (16.0s @ 60fps)
const T = 18;

export const TaktisReelsMitosFakta: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const whooshFrames = [132, 342, 552, 774];
  const popFrames = [184, 394, 604];
  const chimeFrames = [216, 426, 636, 868];

  return (
    <AbsoluteFill style={{ backgroundColor: REELS_COLORS.navyDeep }}>
      <Audio
        src={staticFile('audio/bgm-studio-groove.wav')}
        volume={(f) => interpolate(f, [0, 12, durationInFrames - 45, durationInFrames], [0, 0.52, 0.52, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
      />
      {whooshFrames.map((from) => (
        <Sequence key={`w-${from}`} from={from} durationInFrames={26}>
          <Audio src={staticFile('audio/sfx-whoosh-clean.wav')} volume={0.26} />
        </Sequence>
      ))}
      {popFrames.map((from) => (
        <Sequence key={`p-${from}`} from={from} durationInFrames={10}>
          <Audio src={staticFile('audio/sfx-pop.wav')} volume={0.2} />
        </Sequence>
      ))}
      {chimeFrames.map((from) => (
        <Sequence key={`c-${from}`} from={from} durationInFrames={34}>
          <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.24} />
        </Sequence>
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={150}><MythAct1Hook /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-bottom' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={228}>
          <MythFactScene
            theme="dark"
            num="1"
            myth="Bikin website bisnis pasti mahal, puluhan juta."
            factTitle="Mulai Rp750.000 Terima Beres."
            factDesc="Sudah termasuk desain rapi di HP & laptop, gratis domain (.my.id / .com), dan server aktif 1 tahun."
            bottomNote="Harga transparan sesuai skala bisnis"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={228}>
          <MythFactScene
            theme="light"
            num="2"
            myth="Harus paham coding & IT biar bisa kelola website."
            factTitle="Ada Halaman Admin Mandiri."
            factDesc="Pada Paket Business & Custom, Anda bisa ubah teks, foto produk, atau layanan sendiri tanpa sentuh kode."
            bottomNote="Mudah dipakai tim non-IT"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-left' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={240}>
          <MythFactScene
            theme="dark"
            num="3"
            myth="Pengerjaannya lama sampai berbulan-bulan."
            factTitle="Selesai 3–5 Hari Kerja."
            factDesc="Landing Page siap tayang dalam 3–5 hari kerja dan Company Profile 7–14 hari kerja, lengkap garansi teknis."
            bottomNote="Estimasi jelas dari hari pertama"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={186}><MythAct5Outro /></TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
