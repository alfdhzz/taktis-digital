import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

/**
 * Tactile fine organic texture overlay (updates subtly every 4 frames @ 60fps = 15fps cinema grain cadence)
 * Breaks the sterile "flat digital vector / AI" feel without adding noise artifacts.
 */
export const FilmGrain: React.FC<{ opacity?: number }> = ({ opacity = 0.038 }) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 4) % 12;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity, mixBlendMode: 'overlay', zIndex: 90 }}>
      <svg width="100%" height="100%">
        <filter id={`grain-${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
            seed={seed + 1}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};
