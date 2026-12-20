import React from 'react';
import { Composition } from 'remotion';
import { TaktisDigitalAd } from './TaktisDigitalAd';
import { TaktisReelsBeforeAfter } from './reels02/TaktisReelsBeforeAfter';
import { TaktisReelsEdukasi } from './reels03/TaktisReelsEdukasi';
import { TaktisReelsWebApp } from './reels04/TaktisReelsWebApp';
import { TaktisReelsAlurKerja } from './reels05/TaktisReelsAlurKerja';
import { TaktisReelsCompro } from './reels06/TaktisReelsCompro';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Reels #1: Promo Utama & Daftar Harga (9:16 @ 60fps, 18.0s) */}
      <Composition
        id="TaktisDigitalReels"
        component={TaktisDigitalAd}
        durationInFrames={1080}
        fps={60}
        width={1080}
        height={1920}
      />

      {/* Reels #2: Before vs After — Transformasi Website (9:16 @ 60fps, 17.0s) */}
      <Composition
        id="TaktisReelsBeforeAfter"
        component={TaktisReelsBeforeAfter}
        durationInFrames={1020}
        fps={60}
        width={1080}
        height={1920}
      />

      {/* Reels #3: Edukasi — 3 Alasan Calon Klien Ragu Tanpa Website (9:16 @ 60fps, 16.0s) */}
      <Composition
        id="TaktisReelsEdukasi"
        component={TaktisReelsEdukasi}
        durationInFrames={960}
        fps={60}
        width={1080}
        height={1920}
      />

      {/* Reels #4: Custom Web App & Sistem Operasional Bisnis (9:16 @ 60fps, 16.0s) */}
      <Composition
        id="TaktisReelsWebApp"
        component={TaktisReelsWebApp}
        durationInFrames={960}
        fps={60}
        width={1080}
        height={1920}
      />

      {/* Reels #5: Alur Kerja Terima Beres & DP 50% Aman (9:16 @ 60fps, 16.0s) */}
      <Composition
        id="TaktisReelsAlurKerja"
        component={TaktisReelsAlurKerja}
        durationInFrames={960}
        fps={60}
        width={1080}
        height={1920}
      />

      {/* Reels #6: Spotlight Paket Business — Company Profile (9:16 @ 60fps, 16.0s) */}
      <Composition
        id="TaktisReelsCompro"
        component={TaktisReelsCompro}
        durationInFrames={960}
        fps={60}
        width={1080}
        height={1920}
      />
    </>
  );
};
