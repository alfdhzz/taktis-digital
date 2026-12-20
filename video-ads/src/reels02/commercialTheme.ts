import { loadFont as loadPlusJakarta } from '@remotion/google-fonts/PlusJakartaSans';

const jakarta = loadPlusJakarta('normal', {
  weights: ['500', '600', '700', '800'],
  subsets: ['latin'],
});

export const COMMERCIAL_FONT = jakarta.fontFamily;

export const COMMERCIAL_COLORS = {
  white: '#FFFFFF',
  offWhite: '#F5F7FA',
  navyDeep: '#061226',
  navy: '#0B2249',
  navyMid: '#133C6F',
  blueAccent: '#2C5C93',
  blueLight: '#5985BD',
  blueSoft: '#93C5FD',
  greenWa: '#25D366',
  greenDark: '#075E54',
  darkText: '#09152B',
  mutedText: '#64748B',
  redSoft: '#EF4444',
} as const;
