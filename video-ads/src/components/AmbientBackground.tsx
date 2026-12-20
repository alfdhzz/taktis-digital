import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS } from '../theme';

export const AmbientBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const orb1X = interpolate(frame, [0, durationInFrames], [-120, 140]);
  const orb1Y = interpolate(frame, [0, durationInFrames], [-80, 120]);
  const orb2X = interpolate(frame, [0, durationInFrames], [140, -100]);
  const orb2Y = interpolate(frame, [0, durationInFrames], [120, -90]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${COLORS.bgDark} 0%, ${COLORS.bg} 48%, #0E2C5E 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Dot Grid Subtle Pattern (match Hero.tsx) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.16,
          backgroundImage: `radial-gradient(${COLORS.brand300} 1.5px, transparent 1.5px)`,
          backgroundSize: '36px 36px',
        }}
      />

      {/* Ambient Glow Top-Right */}
      <div
        style={{
          position: 'absolute',
          top: -180,
          right: -180,
          width: 780,
          height: 780,
          borderRadius: '50%',
          transform: `translate(${orb1X}px, ${orb1Y}px)`,
          background:
            'radial-gradient(circle, rgba(89, 133, 189, 0.32) 0%, rgba(44, 92, 147, 0.12) 45%, transparent 72%)',
        }}
      />

      {/* Ambient Glow Bottom-Left */}
      <div
        style={{
          position: 'absolute',
          bottom: -200,
          left: -200,
          width: 820,
          height: 820,
          borderRadius: '50%',
          transform: `translate(${orb2X}px, ${orb2Y}px)`,
          background:
            'radial-gradient(circle, rgba(44, 92, 147, 0.34) 0%, rgba(19, 60, 111, 0.14) 50%, transparent 72%)',
        }}
      />
    </AbsoluteFill>
  );
};
