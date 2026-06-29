/**
 * Angels Network — design tokens (the brandable layer).
 * Swap these values to re-skin the whole app. Defaults lean to Community Angels
 * green/gold; change `palette` to rebrand in one place.
 */
export const palette = {
  green: '#1F5A44',
  greenDark: '#143C2D',
  greenSoft: '#E7EFEA',
  gold: '#C79A3B',
  goldSoft: '#F3E9CE',
  cream: '#FAF7F0',
  white: '#FFFFFF',
  ink: '#1E2A24',
  body: '#46514A',
  sub: '#7A857D',
  line: 'rgba(30,42,36,0.10)',
  lineSoft: 'rgba(30,42,36,0.06)',
  danger: '#B4452F',
  success: '#2E7D52',
};

export const theme = {
  color: {
    bg: palette.cream,
    surface: palette.white,
    inset: palette.greenSoft,
    primary: palette.green,
    primaryDark: palette.greenDark,
    accent: palette.gold,
    accentSoft: palette.goldSoft,
    ink: palette.ink,
    body: palette.body,
    sub: palette.sub,
    line: palette.line,
    lineSoft: palette.lineSoft,
    onPrimary: palette.white,
    danger: palette.danger,
    success: palette.success,
  },
  space: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 },
  radius: { sm: 8, md: 12, lg: 18, xl: 26, pill: 999 },
  font: {
    h1: 28, h2: 22, h3: 18, body: 15, small: 13, tiny: 11,
  },
  weight: { regular: '400' as const, medium: '500' as const, bold: '700' as const },
  shadow: {
    card: {
      shadowColor: '#1E2A24', shadowOpacity: 0.08, shadowRadius: 14,
      shadowOffset: { width: 0, height: 6 }, elevation: 3,
    },
  },
};

export type Theme = typeof theme;
