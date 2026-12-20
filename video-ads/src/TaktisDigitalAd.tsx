import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  Series,
  interpolate,
  staticFile,
  useVideoConfig,
} from 'remotion';
import { SceneHook } from './scenes/SceneHook';
import { SceneBrandUI } from './scenes/SceneBrandUI';
import { SceneWebsitePricing } from './scenes/SceneWebsitePricing';
import { SceneBundling } from './scenes/SceneBundling';
import { SceneCTA } from './scenes/SceneCTA';
import { FilmGrain } from './components/FilmGrain';
import { COLORS } from './theme';

// Total durasi @ 60fps: 168 + 324 + 264 + 180 + 144 = 1080 frames (18.0 detik mulus 60fps!)
export const TaktisDigitalAd: React.FC = () => {
  const { durationInFrames } = useVideoConfig();

  // Exact synced click frames (Act 2 CTA click=416, Act 3 Row 2 click=630, Act 5 WA click=1020)
  const clickFrames = [416, 630, 1020];
  // Exact synced zoom/cut frames (Act 1 curtain=92, Act 2 zoom-punch=444, Act 4 split=754, Act 5 reveal=934)
  const zoomFrames = [92, 444, 754, 934];
  // Subtle typographic ticks (Act 1 lines=4, 26; Act 3 rows=508, 526, 544)
  const tickFrames = [4, 26, 508, 526, 544];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDark }}>
      {/* Understated Minimal Groove (Non-AI, Non-Cheesy) */}
      <Audio
        src={staticFile('audio/bgm-minimal.wav')}
        volume={(f) =>
          interpolate(f, [0, 20, durationInFrames - 48, durationInFrames], [0, 0.4, 0.4, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />

      {/* Crisp Realistic Mouse-Click SFX Synced to Interactive Cursor */}
      {clickFrames.map((from) => (
        <Sequence key={`click-${from}`} from={from} durationInFrames={12}>
          <Audio src={staticFile('audio/sfx-click.wav')} volume={0.62} />
        </Sequence>
      ))}

      {/* Cinematic Camera Zoom / Split-Curtain Whoosh SFX */}
      {zoomFrames.map((from) => (
        <Sequence key={`zoom-${from}`} from={from} durationInFrames={28}>
          <Audio src={staticFile('audio/sfx-zoom.wav')} volume={0.34} />
        </Sequence>
      ))}

      {/* Subtle Tactile UI Ticks */}
      {tickFrames.map((from) => (
        <Sequence key={`tick-${from}`} from={from} durationInFrames={8}>
          <Audio src={staticFile('audio/sfx-tick.wav')} volume={0.2} />
        </Sequence>
      ))}

      {/* 5-Act 60fps Boutique Creative Agency Sequence */}
      <Series>
        <Series.Sequence durationInFrames={168}>
          <SceneHook />
        </Series.Sequence>

        <Series.Sequence durationInFrames={324}>
          <SceneBrandUI />
        </Series.Sequence>

        <Series.Sequence durationInFrames={264}>
          <SceneWebsitePricing />
        </Series.Sequence>

        <Series.Sequence durationInFrames={180}>
          <SceneBundling />
        </Series.Sequence>

        <Series.Sequence durationInFrames={144}>
          <SceneCTA />
        </Series.Sequence>
      </Series>

      {/* Subtle 35mm Tactile Film Grain Overlay */}
      <FilmGrain opacity={0.036} />
    </AbsoluteFill>
  );
};
