import React from 'react';
import { Composition } from 'remotion';
import { TaktisDigitalAd } from './TaktisDigitalAd';
import { TaktisReelsBeforeAfter } from './reels02/TaktisReelsBeforeAfter';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Reels #1: Promo Utama & Daftar Harga (9:16 @ 60fps) */}
      <Composition
        id="TaktisDigitalReels"
        component={TaktisDigitalAd}
        durationInFrames={1080}
        fps={60}
        width={1080}
        height={1920}
      />

      {/* Reels #2: Before vs After — Commercial Motion 60fps (17.0s) */}
      <Composition
        id="TaktisReelsBeforeAfter"
        component={TaktisReelsBeforeAfter}
        durationInFrames={1020}
        fps={60}
        width={1080}
        height={1920}
      />

      {/* Format Persegi 1:1 @ 60fps — Instagram Feed, Facebook Feed, WhatsApp Broadcast */}
      <Composition
        id="TaktisDigitalSquare"
        component={TaktisDigitalAd}
        durationInFrames={1080}
        fps={60}
        width={1080}
        height={1080}
      />
    </>
  );
};
