import { loadFont as loadPlusJakarta } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';

const jakarta = loadPlusJakarta('normal', {
  weights: ['600', '700', '800'],
  subsets: ['latin'],
});

const inter = loadInter('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

export const REELS_HEADING_FONT = jakarta.fontFamily;
export const REELS_BODY_FONT = inter.fontFamily;

export const REELS_COLORS = {
  white: '#FFFFFF',
  ice: '#F4F8FD',
  iceBorder: '#D4E3F5',
  navyDeep: '#071733',
  navy: '#0B2249',
  navyMid: '#143B73',
  navyCard: '#102C56',
  blueAccent: '#2563EB',
  blueSoft: '#8EB5E0',
  blueBright: '#60A5FA',
  emerald: '#10B981',
  emeraldSoft: '#A7F3D0',
  inkDark: '#0B2249',
  inkMuted: '#4A6487',
  inkLight: '#CBDDF7',
} as const;

// Instagram Reels 9:16 Safe Margins (1080x1920)
export const SAFE_PADDING = {
  top: 240,
  bottom: 350,
  left: 76,
  right: 118,
} as const;
