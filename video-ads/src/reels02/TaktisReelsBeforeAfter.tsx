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
import { Reels02Hook } from './Reels02Hook';
import { Reels02Before } from './Reels02Before';
import { Reels02After } from './Reels02After';
import { Reels02Compare } from './Reels02Compare';
import { Reels02Outro } from './Reels02Outro';
import { COMMERCIAL_COLORS } from './commercialTheme';

// Total @ 60fps: 162 + 258 + 282 + 168 + 150 = 1020 frames (17.0 detik, 60fps mulus!)
export const TaktisReelsBeforeAfter: React.FC = () => {
  const { durationInFrames } = useVideoConfig();

  // Audio hit sync:
  // Kinetic hook hits: 0, 54, 108 | Phone chat pings: 178, 214, 256 | 3-beat flash: 702, 734, 766
  const tickFrames = [2, 54, 108, 178, 214, 256, 702, 734, 766, 800];
  // Big kinetic moves: 3D Phone Flip (162+148=310), Before/After Slider Wipe (420+18=438), Outro reveal (868)
  const zoomFrames = [160, 310, 438, 700, 868];

  return (
    <AbsoluteFill style={{ backgroundColor: COMMERCIAL_COLORS.navyDeep }}>
      <Audio
        src={staticFile('audio/bgm-studio-pulse.wav')}
        volume={(f) =>
          interpolate(f, [0, 14, durationInFrames - 42, durationInFrames], [0, 0.5, 0.5, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />

      {zoomFrames.map((from) => (
        <Sequence key={`zoom-${from}`} from={from} durationInFrames={28}>
          <Audio src={staticFile('audio/sfx-zoom.wav')} volume={0.34} />
        </Sequence>
      ))}

      {tickFrames.map((from) => (
        <Sequence key={`tick-${from}`} from={from} durationInFrames={8}>
          <Audio src={staticFile('audio/sfx-tick.wav')} volume={0.26} />
        </Sequence>
      ))}

      <Series>
        <Series.Sequence durationInFrames={162}>
          <Reels02Hook />
        </Series.Sequence>

        <Series.Sequence durationInFrames={258}>
          <Reels02Before />
        </Series.Sequence>

        <Series.Sequence durationInFrames={282}>
          <Reels02After />
        </Series.Sequence>

        <Series.Sequence durationInFrames={168}>
          <Reels02Compare />
        </Series.Sequence>

        <Series.Sequence durationInFrames={150}>
          <Reels02Outro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
