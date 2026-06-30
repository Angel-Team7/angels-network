/**
 * Angels Network — design tokens (the brandable layer).
 * Alentejo warmth: limewashed paper, deep olive-pine green, wheat gold, warm light.
 * Re-skin the whole app by editing `palette`. Fonts: Fraunces (display) + Manrope (UI).
 */
export const palette = {
  green: '#1C5340',       // deep olive-pine
  greenDark: '#123A2C',
  greenSoft: '#E4ECE6',
  gold: '#C8A24A',        // wheat gold
  goldDeep: '#9A7A2E',
  goldSoft: '#F3E8CD',
  cream: '#F7F3EC',       // limewash paper
  inset: '#EFE9DC',
  white: '#FFFFFF',
  ink: '#1F241E',         // warm near-black
  body: '#4B5048',
  sub: '#8A8474',         // warm taupe
  line: 'rgba(31,36,30,0.10)',
  lineSoft: 'rgba(31,36,30,0.055)',
  danger: '#B0502E',
  success: '#2E7D54',
  scrim: 'rgba(18,28,22,0.30)',
};

export const fonts = {
  display: 'Fraunces_600SemiBold',
  displayBold: 'Fraunces_700Bold',
  displayMed: 'Fraunces_500Medium',
  ui: 'Manrope_500Medium',
  uiReg: 'Manrope_400Regular',
  uiSemi: 'Manrope_600SemiBold',
  uiBold: 'Manrope_700Bold',
  uiBlack: 'Manrope_800ExtraBold',
};

export const theme = {
  color: {
    bg: palette.cream,
    surface: palette.white,
    inset: palette.inset,
    primary: palette.green,
    primaryDark: palette.greenDark,
    primarySoft: palette.greenSoft,
    accent: palette.gold,
    accentDeep: palette.goldDeep,
    accentSoft: palette.goldSoft,
    ink: palette.ink,
    body: palette.body,
    sub: palette.sub,
    line: palette.line,
    lineSoft: palette.lineSoft,
    onPrimary: '#FBF7EE',
    danger: palette.danger,
    success: palette.success,
    save: palette.gold,
    scrim: palette.scrim,
  },
  font: fonts,
  size: { hero: 32, h1: 27, h2: 21, h3: 17, body: 15, small: 13, tiny: 11.5 },
  space: { xs: 4, sm: 8, md: 12, lg: 16, xl: 22, xxl: 32 },
  radius: { sm: 8, md: 12, lg: 18, xl: 24, xxl: 30, pill: 999 },
  weight: { regular: '400' as const, medium: '500' as const, bold: '700' as const },
  shadow: {
    soft: { shadowColor: '#2A2418', shadowOpacity: 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
    card: { shadowColor: '#2A2418', shadowOpacity: 0.1, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 4 },
    float: { shadowColor: '#2A2418', shadowOpacity: 0.16, shadowRadius: 26, shadowOffset: { width: 0, height: 12 }, elevation: 8 },
  },
};

export type Theme = typeof theme;
