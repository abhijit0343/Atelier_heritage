/**
 * Design System Theme
 * Palette: Forest Green, Refined Gold, Deep Ink, Sand Hairlines
 * 4/8-point spacing grid, restrained radii (4-8px), real typographic scale
 */

export const colors = {
  // Backgrounds
  background: '#FFFFFF',
  surface: '#FAF9F5',
  surfaceCard: '#FFFFFF',
  surfaceMuted: '#F4F2EC',

  // Primary: Forest Green
  primary: '#1F4D3A',
  primaryDark: '#14352A',
  primaryLight: '#2D6B52',
  primaryWash: '#EBF2EE',

  // Accent: Refined Gold
  accent: '#B08D3C',
  accentDark: '#8C6F2C',
  accentLight: '#D4B468',
  accentWash: '#F8F4EA',

  // Typography
  text: '#1A1A1A',
  textMuted: '#6B6B63',
  textSecondary: '#4A4A45',
  textOnPrimary: '#FFFFFF',
  textOnAccent: '#FFFFFF',

  // Borders & Dividers
  border: '#E6E2D8',
  borderDark: '#D4CEBF',

  // Feedback
  success: '#2E7D32',
  danger: '#B3261E',
  warning: '#ED6C02',

  // Overlay
  scrim: 'rgba(20, 53, 42, 0.45)',
};

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
};

export const radii = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 6,
  lg: 8,
  xl: 12,
  pill: 9999,
};

export const typography = {
  // Font families match Cormorant Garamond & Inter
  serifRegular: 'CormorantGaramond_400Regular',
  serifMedium: 'CormorantGaramond_500Medium',
  serifSemiBold: 'CormorantGaramond_600SemiBold',
  serifBold: 'CormorantGaramond_700Bold',

  sansRegular: 'Inter_400Regular',
  sansMedium: 'Inter_500Medium',
  sansSemiBold: 'Inter_600SemiBold',
  sansBold: 'Inter_700Bold',

  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    display: 32,
    hero: 40,
  },

  lineHeights: {
    xs: 14,
    sm: 18,
    md: 22,
    lg: 24,
    xl: 28,
    xxl: 32,
    display: 38,
    hero: 46,
  },
};

export const shadows = {
  none: {},
  subtle: {
    shadowColor: '#14352A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  card: {
    shadowColor: '#14352A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },
};
