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

// ==================== ACT 1: HOOK MANUAL -> SISTEM WEB (150f) ====================
const AppAct1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const strikeProgress = interpolate(frame, [66, 94], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subSpring = spring({ frame: Math.max(0, frame - 92), fps, config: { damping: 18, stiffness: 175 } });

  const lines = [
    { text: 'Masih Rekap', delay: 4 },
    { text: 'Stok & Omzet', delay: 24 },
    { text: 'Pakai Excel', delay: 44 },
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
        {/* Top Lockup */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 62, height: 62, borderRadius: 16, overflow: 'hidden', background: REELS_COLORS.ice }}>
            <Img src={staticFile('logo-taktis.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 28, color: REELS_COLORS.white }}>Taktis Digital</div>
            <div style={{ fontSize: 19, fontWeight: 500, color: REELS_COLORS.blueSoft }}>Custom Web App &amp; Project IT</div>
          </div>
        </div>

        {/* Kinetic Hook */}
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
                    fontSize: 88,
                    lineHeight: 1.1,
                    letterSpacing: '-0.03em',
                    color: REELS_COLORS.white,
                    transform: `translateY(${y}px)`,
                    opacity: op,
                  }}
                >
                  {l.text}
                </div>
              </div>
            );
          })}

          {/* Animated Strikethrough on "Manual?" */}
          <div style={{ position: 'relative', display: 'inline-block', marginTop: 6 }}>
            <div
              style={{
                fontFamily: REELS_HEADING_FONT,
                fontWeight: 800,
                fontSize: 88,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                color: '#94A3B8',
                opacity: interpolate(frame, [54, 66], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
              }}
            >
              Manual?
            </div>
            <div
              style={{
                position: 'absolute',
                top: '54%',
                left: -6,
                right: -6,
                height: 10,
                borderRadius: 99,
                background: '#EF4444',
                transform: `scaleX(${strikeProgress})`,
                transformOrigin: 'left center',
              }}
            />
          </div>

          <div
            style={{
              marginTop: 44,
              fontFamily: REELS_HEADING_FONT,
              fontWeight: 700,
              fontSize: 38,
              lineHeight: 1.35,
              color: REELS_COLORS.blueBright,
              opacity: interpolate(frame, [92, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
              transform: `translateY(${interpolate(subSpring, [0, 1], [28, 0])}px)`,
            }}
          >
            Saatnya beralih ke sistem web
            <br />
            yang otomatis &amp; terpantau rapi.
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

// ==================== ACT 2: LIVE ANIMATED DASHBOARD UI (252f) ====================
const CHART_BARS = [
  { lbl: 'Sen', pct: 46 },
  { lbl: 'Sel', pct: 62 },
  { lbl: 'Rab', pct: 55 },
  { lbl: 'Kam', pct: 76 },
  { lbl: 'Jum', pct: 84 },
  { lbl: 'Sab', pct: 96 },
  { lbl: 'Min', pct: 88 },
];

const AppAct2Dashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 18, stiffness: 155 } });
  const cardY = interpolate(cardSpring, [0, 1], [80, 0]);
  const cardOp = interpolate(frame, [8, 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const revenueVal = Math.round(interpolate(frame, [26, 130], [18, 148], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const txVal = Math.round(interpolate(frame, [26, 130], [14, 124], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  const roles = ['Owner', 'Admin', 'Kasir / Staf'];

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
            Dashboard Operasional Real-Time
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 58, lineHeight: 1.15, letterSpacing: '-0.025em', color: REELS_COLORS.navy }}>
            Semua Data Bisnis
            <br />
            dalam Satu Layar.
          </div>
        </div>

        {/* Clean Studio Light Dashboard Mockup (Anti-AI-Slop) */}
        <div
          style={{
            background: REELS_COLORS.white,
            border: `2px solid ${REELS_COLORS.iceBorder}`,
            borderRadius: 32,
            padding: '38px 36px',
            boxShadow: '0 24px 60px rgba(11, 34, 73, 0.10)',
            opacity: cardOp,
            transform: `translateY(${cardY}px)`,
          }}
        >
          {/* Dashboard Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 24, borderBottom: `1.5px solid ${REELS_COLORS.ice}` }}>
            <div>
              <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 28, color: REELS_COLORS.navy }}>Ringkasan Bisnis</div>
              <div style={{ fontSize: 19, color: REELS_COLORS.inkMuted, marginTop: 2 }}>Laporan Otomatis • Tersinkronisasi</div>
            </div>
            <div style={{ padding: '8px 18px', borderRadius: 999, background: '#ECFDF5', color: '#059669', fontSize: 19, fontWeight: 700 }}>
              +28,4% Bulan Ini
            </div>
          </div>

          {/* Live Counting KPI Pair */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, marginTop: 26 }}>
            <div style={{ background: REELS_COLORS.ice, borderRadius: 22, padding: '24px 26px' }}>
              <div style={{ fontSize: 20, fontWeight: 600, color: REELS_COLORS.inkMuted }}>Omzet Bulan Ini</div>
              <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 42, color: REELS_COLORS.navy, marginTop: 8 }}>
                Rp{revenueVal},5 Jt
              </div>
            </div>
            <div style={{ background: REELS_COLORS.ice, borderRadius: 22, padding: '24px 26px' }}>
              <div style={{ fontSize: 20, fontWeight: 600, color: REELS_COLORS.inkMuted }}>Transaksi Hari Ini</div>
              <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 42, color: REELS_COLORS.blueAccent, marginTop: 8 }}>
                {txVal} Order
              </div>
            </div>
          </div>

          {/* Animated 7-Day Revenue Bar Chart */}
          <div style={{ marginTop: 30, paddingTop: 24, borderTop: `1.5px solid ${REELS_COLORS.ice}` }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: REELS_COLORS.navy, marginBottom: 20 }}>Grafik Penjualan Mingguan</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: 220, gap: 16 }}>
              {CHART_BARS.map((bar, idx) => {
                const bp = spring({ frame: Math.max(0, frame - (36 + idx * 9)), fps, config: { damping: 16, stiffness: 150 } });
                const h = Math.max(12, Math.round(185 * (bar.pct / 100) * bp));
                const isPeak = idx === 5;
                return (
                  <div key={bar.lbl} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                    <div
                      style={{
                        width: '100%',
                        height: h,
                        borderRadius: 12,
                        background: isPeak
                          ? `linear-gradient(180deg, ${REELS_COLORS.blueAccent} 0%, ${REELS_COLORS.navy} 100%)`
                          : '#CBDDF7',
                      }}
                    />
                    <span style={{ fontSize: 18, fontWeight: 600, color: isPeak ? REELS_COLORS.navy : REELS_COLORS.inkMuted }}>{bar.lbl}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Multi-Role Access Bar */}
          <div style={{ marginTop: 26, paddingTop: 22, borderTop: `1.5px solid ${REELS_COLORS.ice}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 20, fontWeight: 600, color: REELS_COLORS.inkMuted }}>Akses Login Bertingkat:</span>
            <div style={{ display: 'flex', gap: 10 }}>
              {roles.map((r, i) => {
                const rop = interpolate(frame, [120 + i * 14, 134 + i * 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                return (
                  <span
                    key={r}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 10,
                      background: i === 0 ? REELS_COLORS.navy : REELS_COLORS.ice,
                      color: i === 0 ? REELS_COLORS.white : REELS_COLORS.navy,
                      fontSize: 18,
                      fontWeight: 700,
                      opacity: rop,
                    }}
                  >
                    {r}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.inkMuted, display: 'flex', justifyContent: 'space-between' }}>
          <span>Bisa diakses dari Laptop &amp; HP</span>
          <span style={{ color: REELS_COLORS.navy }}>taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 3: 4 MODULAR SYSTEMS (228f) ====================
const MODULES = [
  { num: '01', title: 'Sistem Kasir (POS)', desc: 'Transaksi cepat, cetak struk & rekap otomatis per shift.', delay: 14 },
  { num: '02', title: 'Stok & Inventaris', desc: 'Pantau barang masuk, keluar & peringatan stok menipis.', delay: 42 },
  { num: '03', title: 'Laporan Keuangan', desc: 'Laba rugi, arus kas & ekspor laporan harian hingga bulanan.', delay: 70 },
  { num: '04', title: 'Booking & Antrean', desc: 'Jadwal layanan klinik, studio, atau jasa tanpa bentrok.', delay: 98 },
];

const AppAct3Modules: React.FC = () => {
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
            Dibangun Sesuai SOP Anda
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.15, letterSpacing: '-0.025em', color: REELS_COLORS.white }}>
            Sistem Apa yang
            <br />
            <span style={{ color: REELS_COLORS.blueBright }}>Bisa Kami Bangun?</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {MODULES.map((m) => {
            const p = spring({ frame: Math.max(0, frame - m.delay), fps, config: { damping: 18, stiffness: 170 } });
            const scale = interpolate(p, [0, 1], [0.88, 1]);
            const op = interpolate(frame, [m.delay, m.delay + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <div
                key={m.num}
                style={{
                  background: 'rgba(255, 255, 255, 0.07)',
                  border: '1.5px solid rgba(147, 197, 253, 0.24)',
                  borderRadius: 28,
                  padding: '34px 30px',
                  opacity: op,
                  transform: `scale(${scale})`,
                }}
              >
                <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 26, color: REELS_COLORS.blueBright, marginBottom: 14 }}>
                  {m.num}
                </div>
                <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 31, color: REELS_COLORS.white, lineHeight: 1.24 }}>
                  {m.title}
                </div>
                <div style={{ fontSize: 22, lineHeight: 1.48, color: REELS_COLORS.inkLight, marginTop: 12 }}>
                  {m.desc}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 23, fontWeight: 600, color: REELS_COLORS.blueSoft, borderTop: '1.5px solid rgba(147,197,253,0.2)', paddingTop: 24, display: 'flex', justifyContent: 'space-between' }}>
          <span>Bisa kustom fitur sesuai kebutuhan usaha</span>
          <span>@taktis.digital</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 4: PAKET CUSTOM OFFER (216f) ====================
const CUSTOM_SPECS = [
  'Fitur & alur kerja dirancang khusus sesuai bisnis',
  'Sistem login bertingkat (Owner, Admin, Staf)',
  'Database aman & rekap laporan otomatis',
  'Garansi maintenance & dukungan teknis 1–3 bulan',
];

const AppAct4Offer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bannerSpring = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 165 } });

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
            Paket Custom Web App
          </div>
          <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 60, lineHeight: 1.15, letterSpacing: '-0.025em', color: REELS_COLORS.navy }}>
            Investasi Jelas,
            <br />
            100% Hak Milik.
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
              transform: `scale(${interpolate(bannerSpring, [0, 1], [0.92, 1])})`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 600, color: REELS_COLORS.blueSoft }}>Estimasi Investasi</div>
            <div style={{ fontFamily: REELS_HEADING_FONT, fontWeight: 800, fontSize: 62, marginTop: 6 }}>Mulai Rp5.000.000</div>
            <div style={{ fontSize: 24, color: '#DBEAFE', marginTop: 10, fontWeight: 500 }}>
              Estimasi Pengerjaan: 3–6 Minggu (menyesuaikan fitur)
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
            {CUSTOM_SPECS.map((spec, idx) => {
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
          <span>Skema DP 50% aman &amp; bertahap</span>
          <span style={{ color: REELS_COLORS.navy }}>taktisdigital.my.id</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== ACT 5: STUDIO OUTRO (186f) ====================
const AppAct5Outro: React.FC = () => {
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
            Rapikan Operasional
            <br />
            Bisnis Anda Hari Ini.
          </div>

          <p style={{ fontSize: 26, lineHeight: 1.5, color: REELS_COLORS.inkMuted, marginTop: 18, marginBottom: 38 }}>
            Diskusikan alur kerja &amp; fitur sistem web yang dibutuhkan perusahaan Anda.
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
            Diskusi Sistem via WA &#8594;
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Total duration = (150 + 252 + 228 + 216 + 186) - (4 * 18) = 1032 - 72 = 960 frames (16.0s @ 60fps)
const T = 18;

export const TaktisReelsWebApp: React.FC = () => {
  const { durationInFrames } = useVideoConfig();

  const whooshFrames = [132, 366, 576, 774];
  const popFrames = [66, 174, 380, 408, 436, 464];
  const chimeFrames = [594, 868];

  return (
    <AbsoluteFill style={{ backgroundColor: REELS_COLORS.navyDeep }}>
      <Audio
        src={staticFile('audio/bgm-studio-tech.wav')}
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
          <AppAct1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-bottom' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={252}>
          <AppAct2Dashboard />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: 'from-right' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={228}>
          <AppAct3Modules />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: 'from-left' })} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={216}>
          <AppAct4Offer />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        <TransitionSeries.Sequence durationInFrames={186}>
          <AppAct5Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
