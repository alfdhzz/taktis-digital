import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { COMMERCIAL_COLORS, COMMERCIAL_FONT } from './commercialTheme';

// ACT 2 @ 60fps: 258 frames (4.3 detik)
// REAL 3D iPhone 180° FLIP:
// 0..150  : Front of 3D iPhone shows real Dark WhatsApp chat screen ("kirim foto satu-satu" -> Read -> ghosted)
// 150..216: iPhone physically flips 180° in 3D space (rotateY 0 -> 180 deg) with kinetic camera push
// 216..258: Back face reveals crisp Taktis Digital Website screen!
export const Reels02Before: React.FC = () => {
  const frame = useCurrentFrame();

  const enterP = interpolate(frame, [0, 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Chat messages animate inside the realistic iPhone screen
  const msg1 = interpolate(frame, [16, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const msg2 = interpolate(frame, [52, 74], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const readAlert = interpolate(frame, [94, 112], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // 3D 180-degree Phone Flip (frames 148..208)
  const flipP = interpolate(frame, [148, 208], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const rotY = interpolate(flipP, [0, 1], [-10, 180]);
  const isFlipped = rotY >= 90;

  // Dynamic scale dip during mid-flip for realistic 3D camera parallax
  const flipScale = 1 - Math.sin(flipP * Math.PI) * 0.14;
  const idleTiltX = interpolate(frame, [0, 148], [6, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Top caption swaps right as the phone crosses 90°!
  const captionOp = isFlipped
    ? interpolate(frame, [182, 204], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : interpolate(frame, [0, 20, 152, 174], [0, 1, 1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  return (
    <AbsoluteFill
      style={{
        background: isFlipped
          ? `linear-gradient(160deg, ${COMMERCIAL_COLORS.navyDeep} 0%, ${COMMERCIAL_COLORS.navy} 100%)`
          : '#0A0F1A',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '260px 110px 440px 110px',
        fontFamily: COMMERCIAL_FONT,
        overflow: 'hidden',
      }}
    >
      {/* Dynamic Studio Background Light */}
      <div
        style={{
          position: 'absolute',
          width: 820,
          height: 820,
          borderRadius: '50%',
          top: '32%',
          background: isFlipped
            ? 'radial-gradient(circle, rgba(89, 133, 189, 0.30) 0%, transparent 68%)'
            : 'radial-gradient(circle, rgba(239, 68, 68, 0.16) 0%, transparent 68%)',
          pointerEvents: 'none',
        }}
      />

      {/* Clean Single-Line Commercial Caption (Zero pill badges!) */}
      <div style={{ textAlign: 'center', opacity: captionOp, zIndex: 10 }}>
        <div
          style={{
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: '-0.035em',
            color: COMMERCIAL_COLORS.white,
          }}
        >
          {isFlipped ? 'Ubah jadi 1 link rapi.' : 'Kalau masih kirim manual...'}
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 24,
            fontWeight: 500,
            color: isFlipped ? '#93C5FD' : '#94A3B8',
          }}
        >
          {isFlipped ? 'Profil, layanan & harga langsung terbuka.' : 'Klien capek scroll, lalu pergi.'}
        </div>
      </div>

      {/* 3D FLIPPING SMARTPHONE STAGE */}
      <div
        style={{
          perspective: 1800,
          zIndex: 15,
          opacity: enterP,
          transform: `translateY(${(1 - enterP) * 90}px) scale(${flipScale})`,
        }}
      >
        <div
          style={{
            width: 470,
            height: 920,
            borderRadius: 60,
            padding: 15,
            background: 'linear-gradient(145deg, #334155 0%, #0F172A 100%)',
            border: '2px solid rgba(148, 163, 184, 0.45)',
            boxShadow: '0 48px 100px rgba(0, 0, 0, 0.72)',
            transform: `rotateY(${isFlipped ? rotY - 180 : rotY}deg) rotateX(${isFlipped ? 0 : idleTiltX}deg)`,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 46,
              overflow: 'hidden',
              background: isFlipped ? COMMERCIAL_COLORS.navy : '#0B141A',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Dynamic Island */}
            <div
              style={{
                position: 'absolute',
                top: 14,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 112,
                height: 28,
                borderRadius: 999,
                background: '#000000',
                zIndex: 20,
              }}
            />

            {!isFlipped ? (
              /* FRONT FACE: Realistic Dark WhatsApp Screen */
              <>
                <div
                  style={{
                    padding: '58px 24px 18px 24px',
                    background: '#1F2C34',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: '50%',
                      background: '#3B4A54',
                      color: '#E9EDEF',
                      fontWeight: 700,
                      fontSize: 18,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    CK
                  </div>
                  <div>
                    <div style={{ fontSize: 21, fontWeight: 700, color: '#E9EDEF' }}>Calon Klien</div>
                    <div style={{ fontSize: 15, color: '#8696A0' }}>online</div>
                  </div>
                </div>

                <div
                  style={{
                    flex: 1,
                    padding: '28px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 18,
                  }}
                >
                  {/* Incoming Client Msg */}
                  <div
                    style={{
                      alignSelf: 'flex-start',
                      maxWidth: '84%',
                      background: '#202C33',
                      color: '#E9EDEF',
                      padding: '15px 18px',
                      borderRadius: '18px 18px 18px 4px',
                      fontSize: 20,
                      lineHeight: 1.4,
                      opacity: msg1,
                      transform: `translateY(${(1 - msg1) * 24}px)`,
                    }}
                  >
                    Kak, boleh lihat portofolio &amp; daftar harganya?
                    <div style={{ fontSize: 13, color: '#8696A0', textAlign: 'right', marginTop: 6 }}>14:00</div>
                  </div>

                  {/* Messy Outgoing Reply */}
                  <div
                    style={{
                      alignSelf: 'flex-end',
                      maxWidth: '88%',
                      background: '#005C4B',
                      color: '#E9EDEF',
                      padding: '15px 18px',
                      borderRadius: '18px 18px 4px 18px',
                      fontSize: 19,
                      lineHeight: 1.42,
                      opacity: msg2,
                      transform: `translateY(${(1 - msg2) * 24}px)`,
                    }}
                  >
                    Sebentar kak saya kirim fotonya satu-satu ya...
                    <div
                      style={{
                        marginTop: 12,
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 8,
                      }}
                    >
                      <div style={{ height: 78, borderRadius: 10, background: 'rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>
                        brosur_lama.jpg
                      </div>
                      <div style={{ height: 78, borderRadius: 10, background: 'rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>
                        harga_revisi2.jpg
                      </div>
                    </div>
                    <div style={{ fontSize: 13, color: '#53BDEB', fontWeight: 700, textAlign: 'right', marginTop: 8 }}>
                      14:02 ✓✓
                    </div>
                  </div>

                  {/* Stark Ghosted Notice */}
                  <div
                    style={{
                      marginTop: 'auto',
                      marginBottom: 42,
                      alignSelf: 'center',
                      padding: '14px 26px',
                      borderRadius: 16,
                      background: 'rgba(239, 68, 68, 0.2)',
                      border: '1.5px solid rgba(239, 68, 68, 0.55)',
                      color: '#FCA5A5',
                      fontSize: 20,
                      fontWeight: 700,
                      opacity: readAlert,
                      transform: `scale(${interpolate(readAlert, [0, 1], [0.85, 1])})`,
                    }}
                  >
                    Dibaca • Tidak dibalas lagi
                  </div>
                </div>
              </>
            ) : (
              /* BACK FACE: Real Crisp Taktis Digital Website */
              <Img
                src={staticFile('site-mobile-capture.png')}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
