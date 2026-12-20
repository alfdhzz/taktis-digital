import React from 'react';
import { interpolate } from 'remotion';

interface InteractiveCursorProps {
  x: number;
  y: number;
  opacity?: number;
  /** Local frame relative to when click occurs; negative = before click, >=0 = clicking/ripple */
  clickProgressFrame?: number;
  darkCursor?: boolean;
  scale?: number;
}

export const InteractiveCursor: React.FC<InteractiveCursorProps> = ({
  x,
  y,
  opacity = 1,
  clickProgressFrame = -10,
  darkCursor = false,
  scale = 1,
}) => {
  if (opacity <= 0.01) return null;

  // Tactile press-down micro-scale during click (0..10 frames at 60fps)
  const pressScale =
    clickProgressFrame >= 0 && clickProgressFrame <= 12
      ? interpolate(clickProgressFrame, [0, 4, 12], [1, 0.82, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  // Expanding concentric click ripple (0..28 frames at 60fps)
  const showRipple = clickProgressFrame >= 0 && clickProgressFrame <= 28;
  const rippleScale = showRipple
    ? interpolate(clickProgressFrame, [0, 28], [0.25, 2.3], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;
  const rippleOpacity = showRipple
    ? interpolate(clickProgressFrame, [0, 6, 28], [0, 0.85, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const fill = darkCursor ? '#081730' : '#FFFFFF';
  const stroke = darkCursor ? '#FFFFFF' : '#081730';
  const rippleColor = darkCursor ? '#2C5C93' : '#34D399';

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        transform: `translate(${x}px, ${y}px)`,
        opacity,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {/* Concentric Click Ripple centered on cursor tip (0,0) */}
      {showRipple && (
        <>
          <div
            style={{
              position: 'absolute',
              left: -28,
              top: -28,
              width: 56,
              height: 56,
              borderRadius: '50%',
              border: `3px solid ${rippleColor}`,
              transform: `scale(${rippleScale})`,
              opacity: rippleOpacity,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: -18,
              top: -18,
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: rippleColor,
              transform: `scale(${rippleScale * 0.65})`,
              opacity: rippleOpacity * 0.35,
            }}
          />
        </>
      )}

      {/* High-Precision Studio Pointer SVG */}
      <svg
        width={48 * scale}
        height={48 * scale}
        viewBox="0 0 36 36"
        style={{
          display: 'block',
          transform: `scale(${pressScale})`,
          transformOrigin: 'top left',
          filter: 'drop-shadow(0 8px 16px rgba(7, 20, 43, 0.42))',
        }}
      >
        <path
          d="M5 3L5 28L12.2 21.4L16.8 31L20.6 29.2L16.1 19.8L25.5 19.2L5 3Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
