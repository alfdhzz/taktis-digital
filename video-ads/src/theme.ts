import { loadFont as loadBricolage } from '@remotion/google-fonts/BricolageGrotesque';
import { loadFont as loadInstrumentSerif } from '@remotion/google-fonts/InstrumentSerif';
import { loadFont as loadIBMPlexMono } from '@remotion/google-fonts/IBMPlexMono';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';

const bricolage = loadBricolage('normal', {
  weights: ['600', '700', '800'],
  subsets: ['latin'],
});

const instrumentSerif = loadInstrumentSerif('italic', {
  weights: ['400'],
  subsets: ['latin'],
});

const plexMono = loadIBMPlexMono('normal', {
  weights: ['500', '600', '700'],
  subsets: ['latin'],
});

const inter = loadInter('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

export const FONTS = {
  heading: bricolage.fontFamily,
  serif: instrumentSerif.fontFamily,
  mono: plexMono.fontFamily,
  sans: inter.fontFamily,
};

// Palet Editorial Taktis Digital (Warm Paper + Signature Deep Navy)
export const COLORS = {
  paper: '#F3F1EC',
  paperLight: '#F8F7F4',
  paperBorder: '#D5D2C9',
  bg: '#0B2249',
  bgDark: '#07142B',
  card: '#102B52',
  midNavy: '#133C6F',
  brand200: '#BDD3EE',
  brand300: '#8EB5E0',
  brand400: '#5985BD',
  brand600: '#2C5C93',
  brand950: '#0C1F41',
  border: 'rgba(142, 181, 224, 0.24)',
  borderBright: 'rgba(142, 181, 224, 0.55)',
  white: '#FFFFFF',
  ink: '#0A1931',
  inkMuted: '#4A5568',
  slate200: '#E2E8F0',
  slate300: '#CBD5E1',
  slate400: '#94A3B8',
  emerald: '#10B981',
  emeraldBright: '#34D399',
} as const;
