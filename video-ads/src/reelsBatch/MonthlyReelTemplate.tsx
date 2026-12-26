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
import { MonthlyReelConfig } from './monthlyReelsData';

const CHECK_SVG = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// ==================== ACT 1: KINETIC HOOK (150f) ====================
const BatchAct1Hook: React.FC<{ cfg: MonthlyReelConfig }> = ({ cfg }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isDark = cfg.hookTheme === 'dark';

  const subOp = interpolate(frame, [88, 108], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: isDark
          ? `linear-gradient(160deg, ${REELS_COLORS.navyMid} 0%, ${REELS_COLORS.navy} 52%, ${REELS_COLORS.navyDeep} 100%)`
          : `linear-gradient(170deg, ${REELS_COLORS.white} 0%, ${REELS_COLORS.ice} 100%)`,
        fontFamily: REELS_BODY_FONT,
        overflow: 'hidden',
      }}
    >
      <div style={{ width: '100%', height: '100%', padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 62, height: 62, borderRadius: 16, overflow: 'hidden', background: REELS_COLORS.ice, boxShadow: '0 8px 20px rgba(11,34,73,0.14)' }}>
            <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 28, color: isDark ? REELS_COLORS.white : REELS_COLORS.navy }}>Taktis Digital</div>
            <div style={{ fontSize: 19, fontWeight: 500, color: isDark ? REELS_COLORS.blueSoft : REELS_COLORS.inkMuted }}>{cfg.subtitle}</div>
          </div>
        </div>

        <div>
          {cfg.hookLines.map((l, idx) => {
            const delay = 6 + idx * 20;
            const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 20, stiffness: 185 } });
            const op = interpolate(frame, [delay, delay + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            const color = l.accent
              ? isDark
                ? REELS_COLORS.blueBright
                : REELS_COLORS.blueAccent
              : isDark
                ? REELS_COLORS.white
                : REELS_COLORS.navy;

            return (
              <div key={l.text} style={{ overflow: 'hidden', paddingBottom: 6 }}>
                <div
                  style={{
                    fontFamily: REELS_HEADING_FONT,
                    fontWeight: 800,
                    fontSize: l.accent ? 86 : 80,
                    lineHeight: 1.12,
                    letterSpacing: '-0.03em',
                    color,
                    transform: `translateY(${interpolate(p, [0, 1], [95, 0])}px)`,
                    opacity: op,
                  }}
                >
                  {l.text}
                </div>
              </div>
            );
          })}

          <p style={{ marginTop: 34, fontSize: 31, lineHeight: 1.5, fontWeight: 500, color: isDark ? REELS_COLORS.inkLight : REELS_COLORS.inkMuted, opacity: subOp }}>
            {cfg.hookNote}
          </p>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: isDark ? REELS_COLORS.blueSoft : REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between', borderTop: isDark ? '1.5px solid rgba(147,197,253,0.2)' : `1.5px solid ${REELS_COLORS.iceBorder}`, paddingTop: 24 }}>
          <span>www.taktisdigital.my.id</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 2: 3 KEY POINTS (228f) ====================
const BatchAct2Points: React.FC<{ cfg: MonthlyReelConfig }> = ({ cfg }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Alternate theme from Act 1 for crisp contrast!
  const isDark = cfg.hookTheme === 'light';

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
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: isDark ? REELS_COLORS.blueSoft : REELS_COLORS.blueAccent, marginBottom: 12 }}>
            {cfg.act2Eyebrow}
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.15, letterSpacing: '-0.025em', color: isDark ? REELS_COLORS.white : REELS_COLORS.navy }}>
            {cfg.act2Heading[0]}
            <br />
            <span style={{ color: isDark ? REELS_COLORS.blueBright : REELS_COLORS.navy }}>{cfg.act2Heading[1]}</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {cfg.act2Points.map((pt, idx) => {
            const delay = 14 + idx * 36;
            const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 19, stiffness: 170 } });
            const op = interpolate(frame, [delay, delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div
                key={pt.num}
                style={{
                  background: isDark ? 'rgba(255,255,255,0.07)' : REELS_COLORS.white,
                  border: isDark ? '1.5px solid rgba(147,197,253,0.24)' : `1.5px solid ${REELS_COLORS.iceBorder}`,
                  borderRadius: 26,
                  padding: '32px 34px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 24,
                  boxShadow: isDark ? 'none' : '0 10px 26px rgba(11,34,73,0.05)',
                  opacity: op,
                  transform: `translateX(${interpolate(p, [0, 1], [72, 0])}px)`,
                }}
              >
                <div style={{ width: 62, height: 62, borderRadius: 18, background: isDark ? REELS_COLORS.blueAccent : REELS_COLORS.navy, color: '#fff', fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {pt.num}
                </div>
                <div>
                  <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 31, color: isDark ? REELS_COLORS.white : REELS_COLORS.navy, lineHeight: 1.24 }}>{pt.title}</div>
                  <div style={{ fontSize: 23, lineHeight: 1.48, color: isDark ? REELS_COLORS.inkLight : REELS_COLORS.inkMuted, marginTop: 8 }}>{pt.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 22, fontWeight: 600, color: isDark ? REELS_COLORS.blueSoft : REELS_COLORS.inkMuted, borderTop: isDark ? '1.5px solid rgba(147,197,253,0.2)' : `1.5px solid ${REELS_COLORS.iceBorder}`, paddingTop: 24, display: 'flex', justifyContent: 'space-between' }}>
          <span>{cfg.act2Footer}</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 3: DYNAMIC VISUAL SHOWCASE (240f) ====================
const BatchAct3Showcase: React.FC<{ cfg: MonthlyReelConfig }> = ({ cfg }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isDark = cfg.hookTheme === 'dark';

  const mainSpring = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 18, stiffness: 160 } });
  const scrollY = interpolate(frame, [30, 215], [0, -760], { easing: Easing.inOut(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: isDark ? REELS_COLORS.blueSoft : REELS_COLORS.blueAccent, marginBottom: 12 }}>
            {cfg.act3Eyebrow}
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.15, color: isDark ? REELS_COLORS.white : REELS_COLORS.navy }}>
            {cfg.act3Heading[0]}
            <br />
            <span style={{ color: isDark ? REELS_COLORS.blueBright : REELS_COLORS.blueAccent }}>{cfg.act3Heading[1]}</span>
          </div>
        </div>

        {/* MODE 1: COMPARE */}
        {cfg.act3Mode === 'compare' && cfg.act3CompareLeft && cfg.act3CompareRight && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            <div style={{ background: isDark ? 'rgba(255,255,255,0.06)' : REELS_COLORS.white, border: isDark ? '1.5px solid rgba(147,197,253,0.22)' : `1.5px solid ${REELS_COLORS.iceBorder}`, borderRadius: 28, padding: '34px 36px', transform: `translateY(${interpolate(mainSpring, [0, 1], [40, 0])}px)` }}>
              <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 30, color: isDark ? '#CBD5E1' : REELS_COLORS.inkMuted, marginBottom: 18 }}>{cfg.act3CompareLeft.label}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {cfg.act3CompareLeft.items.map((it) => (
                  <div key={it} style={{ fontSize: 25, color: isDark ? '#94A3B8' : '#64748B', fontWeight: 500 }}>• {it}</div>
                ))}
              </div>
            </div>

            <div style={{ background: isDark ? REELS_COLORS.white : `linear-gradient(145deg, ${REELS_COLORS.navy} 0%, ${REELS_COLORS.navyMid} 100%)`, borderRadius: 30, padding: '38px 38px', boxShadow: '0 22px 48px rgba(2,8,22,0.22)', opacity: interpolate(frame, [40, 56], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
              <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 32, color: isDark ? REELS_COLORS.navy : REELS_COLORS.white, marginBottom: 20 }}>{cfg.act3CompareRight.label}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {cfg.act3CompareRight.items.map((it) => (
                  <div key={it} style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 25, fontWeight: 600, color: isDark ? REELS_COLORS.navy : REELS_COLORS.white }}>
                    <span style={{ width: 32, height: 32, borderRadius: '50%', background: REELS_COLORS.emerald, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{CHECK_SVG}</span>
                    <span>{it}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MODE 2: PHONE LIVE SCROLL */}
        {cfg.act3Mode === 'phone' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
            <div style={{ width: 365, height: 670, borderRadius: 46, padding: 11, background: '#08152C', border: '2px solid rgba(147,197,253,0.4)', boxShadow: '0 28px 60px rgba(2,8,22,0.45)', flexShrink: 0, transform: `translateY(${interpolate(mainSpring, [0, 1], [65, 0])}px)` }}>
              <div style={{ width: '100%', height: '100%', borderRadius: 36, overflow: 'hidden', background: REELS_COLORS.navy }}>
                <Img src={staticFile('site-mobile-capture.png')} style={{ width: '100%', height: 'auto', display: 'block', transform: `translateY(${scrollY}px)` }} />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }}>
              {(cfg.act3Bullets || []).map((b, idx) => {
                const d = 24 + idx * 28;
                const op = interpolate(frame, [d, d + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                return (
                  <div key={b} style={{ background: isDark ? 'rgba(255,255,255,0.08)' : REELS_COLORS.white, border: isDark ? '1.5px solid rgba(147,197,253,0.24)' : `1.5px solid ${REELS_COLORS.iceBorder}`, borderRadius: 22, padding: '24px 24px', opacity: op }}>
                    <div style={{ width: 34, height: 34, borderRadius: '50%', background: REELS_COLORS.emerald, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>{CHECK_SVG}</div>
                    <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 700, fontSize: 25, color: isDark ? REELS_COLORS.white : REELS_COLORS.navy, lineHeight: 1.32 }}>{b}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* MODE 3: REAL TEAM PORTRAITS */}
        {cfg.act3Mode === 'team' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {[
              { img: 'profile-alif.jpeg', role: 'Lead Developer & Co-Founder', name: 'Alif Fajdhan Yudhistiro', bio: 'Arsitektur sistem, kecepatan website, keamanan & pengembangan custom web app.', delay: 14 },
              { img: 'profile-yusup.jpeg', role: 'Project Manager & Co-Founder', name: 'Yusup Kurniawan', bio: 'Konsultasi kebutuhan bisnis, struktur konten, jadwal pengerjaan & kualitas akhir.', delay: 48 },
            ].map((m) => {
              const p = spring({ frame: Math.max(0, frame - m.delay), fps, config: { damping: 18, stiffness: 165 } });
              const op = interpolate(frame, [m.delay, m.delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
              return (
                <div key={m.name} style={{ background: REELS_COLORS.white, border: `1.5px solid ${REELS_COLORS.iceBorder}`, borderRadius: 30, padding: '32px 34px', display: 'flex', alignItems: 'center', gap: 28, boxShadow: '0 14px 34px rgba(11,34,73,0.08)', opacity: op, transform: `translateY(${interpolate(p, [0, 1], [44, 0])}px)` }}>
                  <div style={{ width: 150, height: 150, borderRadius: 26, overflow: 'hidden', flexShrink: 0, border: `2px solid ${REELS_COLORS.iceBorder}` }}>
                    <Img src={staticFile(m.img)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 19, fontWeight: 700, color: REELS_COLORS.blueAccent, marginBottom: 6 }}>{m.role}</div>
                    <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 33, color: REELS_COLORS.navy }}>{m.name}</div>
                    <div style={{ fontSize: 22, lineHeight: 1.46, color: REELS_COLORS.inkMuted, marginTop: 8 }}>{m.bio}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* MODE 4: OFFER HIGHLIGHT */}
        {cfg.act3Mode === 'offer' && (
          <div>
            <div style={{ background: isDark ? REELS_COLORS.white : `linear-gradient(145deg, ${REELS_COLORS.navy} 0%, ${REELS_COLORS.navyMid} 100%)`, borderRadius: 30, padding: '40px 42px', color: isDark ? REELS_COLORS.navy : REELS_COLORS.white, boxShadow: '0 22px 48px rgba(2,8,22,0.22)', transform: `scale(${interpolate(mainSpring, [0, 1], [0.92, 1])})` }}>
              <div style={{ fontSize: 22, fontWeight: 600, color: isDark ? REELS_COLORS.inkMuted : REELS_COLORS.blueSoft }}>{cfg.act3HighlightTitle}</div>
              <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 60, marginTop: 6 }}>{cfg.act3HighlightValue}</div>
              <div style={{ fontSize: 23, color: isDark ? REELS_COLORS.blueAccent : '#DBEAFE', marginTop: 10, fontWeight: 600 }}>{cfg.act3HighlightSub}</div>
            </div>

            <div style={{ marginTop: 26, background: isDark ? 'rgba(255,255,255,0.07)' : REELS_COLORS.white, border: isDark ? '1.5px solid rgba(147,197,253,0.24)' : `1.5px solid ${REELS_COLORS.iceBorder}`, borderRadius: 28, padding: '34px 36px', display: 'flex', flexDirection: 'column', gap: 20 }}>
              {(cfg.act3Bullets || []).map((b, idx) => {
                const d = 32 + idx * 20;
                const op = interpolate(frame, [d, d + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                return (
                  <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 18, opacity: op }}>
                    <span style={{ width: 34, height: 34, borderRadius: '50%', background: REELS_COLORS.emerald, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{CHECK_SVG}</span>
                    <span style={{ fontSize: 25, fontWeight: 600, color: isDark ? REELS_COLORS.white : REELS_COLORS.navy, lineHeight: 1.38 }}>{b}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ fontSize: 23, fontWeight: 600, color: isDark ? REELS_COLORS.blueSoft : REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between' }}>
          <span>DP 50% Aman • 100% Hak Milik</span>
          <span style={{ color: isDark ? REELS_COLORS.white : REELS_COLORS.navy }}>taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 4: STUDIO OUTRO (216f) ====================
const BatchAct4Outro: React.FC<{ cfg: MonthlyReelConfig }> = ({ cfg }) => {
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
            {cfg.outroTitle[0]}
            <br />
            {cfg.outroTitle[1]}
          </div>
          <p style={{ fontSize: 26, lineHeight: 1.5, color: REELS_COLORS.inkMuted, marginTop: 18, marginBottom: 38 }}>
            {cfg.outroSub}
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
            {cfg.outroCta}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Total = (150 + 228 + 240 + 216) - (3 * 18) = 780 frames (13.0s @ 60fps!)
const T = 18;

export const MonthlyReelTemplate: React.FC<{ config: MonthlyReelConfig }> = ({ config }) => {
  const { durationInFrames } = useVideoConfig();
  const whooshFrames = [132, 342, 564];
  const popFrames = [148, 184, 220, 358];
  const chimeFrames = [420, 660];

  return (
    <AbsoluteFill style={{ backgroundColor: REELS_COLORS.navyDeep }}>
      <Audio
        src={staticFile(config.bgmFile)}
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
        <TransitionSeries.Sequence durationInFrames={150}><BatchAct1Hook cfg={config} /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-bottom' })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={228}><BatchAct2Points cfg={config} /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={240}><BatchAct3Showcase cfg={config} /></TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
        <TransitionSeries.Sequence durationInFrames={216}><BatchAct4Outro cfg={config} /></TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
