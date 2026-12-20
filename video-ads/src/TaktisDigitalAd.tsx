import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useVideoConfig,
} from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { fade } from '@remotion/transitions/fade';
import { Scene01Hook } from './reels01/Scene01Hook';
import { Scene02Showcase } from './reels01/Scene02Showcase';
import { Scene03Pricing } from './reels01/Scene03Pricing';
import { Scene04Trust } from './reels01/Scene04Trust';
import { Scene05Outro } from './reels01/Scene05Outro';
import { REELS_COLORS } from './reels01/reelsTheme';

// 120 BPM @ 60fps: 1 beat = 30f, 1 bar = 120f
// Total duration = (156 + 282 + 300 + 210 + 204) - (4 * 18) = 1152 - 72 = 1080 frames (18.0s)
const T = 18;

export const TaktisDigitalAd: React.FC = () => {
  const { durationInFrames } = useVideoConfig();

  // Exact transition start frames for clean whoosh SFX:
  // T1: 156 - 18 = 138
  // T2: 138 + 282 - 18 = 402
  // T3: 402 + 300 - 18 = 684
  // T4: 684 + 210 - 18 = 876
  const whooshFrames = [138, 402, 684, 876];

  // Crisp pop accents on headline punch, phone entry, and trust steps
  const popFrames = [72, 180, 420, 448, 476, 704, 736, 768];

  // Warm studio chime when Paket Business highlights & CTA button pulses
  const chimeFrames = [530, 962];

  return (
    <AbsoluteFill style={{ backgroundColor: REELS_COLORS.navyDeep }}>
      {/* Upbeat 120 BPM Commercial Studio Groove */}
      <Audio
        src={staticFile('audio/bgm-studio-upbeat.wav')}
        volume={(f) =>
          interpolate(f, [0, 12, durationInFrames - 45, durationInFrames], [0, 0.52, 0.52, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />

      {/* Smooth Transition Whooshes */}
      {whooshFrames.map((from) => (
        <Sequence key={`whoosh-${from}`} from={from} durationInFrames={26}>
          <Audio src={staticFile('audio/sfx-whoosh-clean.wav')} volume={0.28} />
        </Sequence>
      ))}

      {/* Subtle Tactile Motion Pops */}
      {popFrames.map((from) => (
        <Sequence key={`pop-${from}`} from={from} durationInFrames={10}>
          <Audio src={staticFile('audio/sfx-pop.wav')} volume={0.18} />
        </Sequence>
      ))}

      {/* Warm Studio Highlight Chimes */}
      {chimeFrames.map((from) => (
        <Sequence key={`chime-${from}`} from={from} durationInFrames={34}>
          <Audio src={staticFile('audio/sfx-chime.wav')} volume={0.26} />
        </Sequence>
      ))}

      {/* 5-Act 60fps Commercial Motion Sequence */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={156}>
          <Scene01Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={282}>
          <Scene02Showcase />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={300}>
          <Scene03Pricing />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-left' })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={210}>
          <Scene04Trust />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence durationInFrames={204}>
          <Scene05Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
