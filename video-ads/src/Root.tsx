import React from 'react';
import { Composition } from 'remotion';
import { TaktisDigitalAd } from './TaktisDigitalAd';
import { TaktisReelsBeforeAfter } from './reels02/TaktisReelsBeforeAfter';
import { TaktisReelsEdukasi } from './reels03/TaktisReelsEdukasi';
import { TaktisReelsWebApp } from './reels04/TaktisReelsWebApp';
import { TaktisReelsAlurKerja } from './reels05/TaktisReelsAlurKerja';
import { TaktisReelsCompro } from './reels06/TaktisReelsCompro';
import { TaktisReelsStarter } from './reels07/TaktisReelsStarter';
import { TaktisReelsSEO } from './reels08/TaktisReelsSEO';
import { TaktisReelsMitosFakta } from './reels09/TaktisReelsMitosFakta';
import { TaktisReels2027 } from './reels10/TaktisReels2027';
import { MonthlyReelTemplate } from './reelsBatch/MonthlyReelTemplate';
import { MONTHLY_REELS } from './reelsBatch/monthlyReelsData';
import { TaktisWebExplainer } from './explainer/TaktisWebExplainer';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="TaktisDigitalReels" component={TaktisDigitalAd} durationInFrames={1080} fps={60} width={1080} height={1920} />
      <Composition id="TaktisReelsBeforeAfter" component={TaktisReelsBeforeAfter} durationInFrames={1020} fps={60} width={1080} height={1920} />
      <Composition id="TaktisReelsEdukasi" component={TaktisReelsEdukasi} durationInFrames={960} fps={60} width={1080} height={1920} />
      <Composition id="TaktisReelsWebApp" component={TaktisReelsWebApp} durationInFrames={960} fps={60} width={1080} height={1920} />
      <Composition id="TaktisReelsAlurKerja" component={TaktisReelsAlurKerja} durationInFrames={960} fps={60} width={1080} height={1920} />
      <Composition id="TaktisReelsCompro" component={TaktisReelsCompro} durationInFrames={960} fps={60} width={1080} height={1920} />
      <Composition id="TaktisReelsStarter" component={TaktisReelsStarter} durationInFrames={960} fps={60} width={1080} height={1920} />
      <Composition id="TaktisReelsSEO" component={TaktisReelsSEO} durationInFrames={960} fps={60} width={1080} height={1920} />
      <Composition id="TaktisReelsMitosFakta" component={TaktisReelsMitosFakta} durationInFrames={960} fps={60} width={1080} height={1920} />
      <Composition id="TaktisReels2027" component={TaktisReels2027} durationInFrames={780} fps={60} width={1080} height={1920} />
      <Composition id="TaktisWebExplainer" component={TaktisWebExplainer} durationInFrames={480} fps={30} width={1280} height={720} />

      {MONTHLY_REELS.map((cfg) => (
        <Composition
          key={cfg.id}
          id={cfg.id}
          component={MonthlyReelTemplate}
          durationInFrames={780}
          fps={60}
          width={1080}
          height={1920}
          defaultProps={{ config: cfg }}
        />
      ))}
    </>
  );
};
