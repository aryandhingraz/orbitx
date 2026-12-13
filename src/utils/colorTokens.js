/**
 * OrbitX Shared Color Tokens (§2.3)
 * Single source of truth for all colors in CSS, Canvas 2D, SVG, and Three.js formats.
 */

export const COLOR_TOKENS = {
  accentTeal: {
    css: 'var(--color-accent-teal)',
    hexStr: '#2DD4BF',
    threeHex: 0x2dd4bf,
  },
  info: {
    css: 'var(--color-info)',
    hexStr: '#60A5FA',
    threeHex: 0x60a5fa,
  },
  infoDeep: {
    css: 'var(--color-info)',
    hexStr: '#3B82F6',
    threeHex: 0x3b82f6,
  },
  success: {
    css: 'var(--color-success-bright)',
    hexStr: '#1EAA52',
    threeHex: 0x1eaa52,
  },
  successBright: {
    css: 'var(--color-success-bright)',
    hexStr: '#1EAA52',
    threeHex: 0x1eaa52,
  },
  emeraldBright: {
    css: '#34D399',
    hexStr: '#34D399',
    threeHex: 0x34d399,
  },
  amber: {
    css: '#FBBF24',
    hexStr: '#FBBF24',
    threeHex: 0xfbbf24,
  },
  sale: {
    css: 'var(--color-sale)',
    hexStr: '#D30005',
    threeHex: 0xd30005,
  },
  alertRed: {
    css: '#EF4444',
    hexStr: '#EF4444',
    threeHex: 0xef4444,
  },
  coralRed: {
    css: '#F87171',
    hexStr: '#F87171',
    threeHex: 0xf87171,
  },
  coralSoft: {
    css: '#FCA5A5',
    hexStr: '#FCA5A5',
    threeHex: 0xfca5a5,
  },
  skySoft: {
    css: '#93C5FD',
    hexStr: '#93C5FD',
    threeHex: 0x93c5fd,
  },
  ink: {
    css: 'var(--color-ink)',
    hexStr: '#FFFFFF',
    threeHex: 0xffffff,
  },
  white: {
    css: '#FFFFFF',
    hexStr: '#FFFFFF',
    threeHex: 0xffffff,
  },
  slateInk: {
    css: '#F8FAFC',
    hexStr: '#F8FAFC',
    threeHex: 0xf8fafc,
  },
  ash: {
    css: 'var(--color-ash)',
    hexStr: '#CBD5E1',
    threeHex: 0xcbd5e1,
  },
  mute: {
    css: 'var(--color-mute)',
    hexStr: '#94A3B8',
    threeHex: 0x94a3b8,
  },
  softCloud: {
    css: 'var(--color-soft-cloud)',
    hexStr: '#141A2B',
    threeHex: 0x141a2b,
  },
  hairline: {
    css: 'var(--color-hairline)',
    hexStr: '#CACACB',
    threeHex: 0xcacacb,
  },
  canvasDeep: {
    css: 'var(--color-canvas)',
    hexStr: '#0A0D18',
    threeHex: 0x0a0d18,
  },
  mapSurface: {
    css: '#0B0F1A',
    hexStr: '#0B0F1A',
    threeHex: 0x0b0f1a,
  },
  deepSpaceTop: {
    css: '#020617',
    hexStr: '#020617',
    threeHex: 0x020617,
  },
  deepSpaceMid: {
    css: '#071026',
    hexStr: '#071026',
    threeHex: 0x071026,
  },
  globeOceanTop: {
    css: '#0A101F',
    hexStr: '#0a101f',
    threeHex: 0x0a101f,
  },
  globeOceanMid: {
    css: '#0F172A',
    hexStr: '#0f172a',
    threeHex: 0x0f172a,
  },
  globeOceanDark: {
    css: '#080D19',
    hexStr: '#080d19',
    threeHex: 0x080d19,
  },
  landmassFill: {
    css: '#1C2842',
    hexStr: '#1c2842',
    threeHex: 0x1c2842,
  },
  violet: {
    css: '#A855F7',
    hexStr: '#A855F7',
    threeHex: 0xa855f7,
  },
  crimson: {
    css: '#F43F5E',
    hexStr: '#F43F5E',
    threeHex: 0xf43f5e,
  },
  magenta: {
    css: '#EC4899',
    hexStr: '#EC4899',
    threeHex: 0xec4899,
  },
  auroraCyan: {
    css: '#38BDF8',
    hexStr: '#38BDF8',
    threeHex: 0x38bdf8,
  },
  sunWarm: {
    css: '#FFFAED',
    hexStr: '#FFFAED',
    threeHex: 0xfffaed,
  },
  exportBg: {
    css: '#0B0E1A',
    hexStr: '#0B0E1A',
    threeHex: 0x0b0e1a,
  },
  exportCard: {
    css: '#141A2E',
    hexStr: '#141A2E',
    threeHex: 0x141a2e,
  },
  brassGold: {
    css: '#C9A227',
    hexStr: '#C9A227',
    threeHex: 0xc9a227,
  },
  parchmentLight: {
    css: '#ECE6D6',
    hexStr: '#ECE6D6',
    threeHex: 0xece6d6,
  },
  parchmentMute: {
    css: '#A9A38F',
    hexStr: '#A9A38F',
    threeHex: 0xa9a38f,
  },
  tealSoft: {
    css: '#5FBFA9',
    hexStr: '#5FBFA9',
    threeHex: 0x5fbfa9,
  },
};

export const RADAR_CITY_COLORS = [
  COLOR_TOKENS.accentTeal,
  COLOR_TOKENS.info,
  COLOR_TOKENS.success,
  COLOR_TOKENS.sale,
];
