import type { AppThemeId, KlonLabPalette } from '../types';

export const APP_THEMES: Record<AppThemeId, KlonLabPalette> = {
  KLONLAB_COBALT: {
    id: 'KLONLAB_COBALT',
    displayName: 'KlonLab Kobalt',
    subtitle: 'Açık laboratuvar beyazı ve kobalt mavi',
    isDark: false,
    background: '#F8FBFF',
    frostSurface: '#F0F5FD',
    cardSurface: '#FFFFFF',
    chamber: '#E7F0FD',
    border: '#C9DDF5',
    primary: '#1A56DB',
    onPrimary: '#FFFFFF',
    primaryContainer: '#DBEAFE',
    secondary: '#D97706',
    secondaryContainer: '#FEF3C7',
    onSecondary: '#FFFFFF',
    tertiary: '#0284C7',
    tertiaryContainer: '#E0F2FE',
    success: '#2563EB',
    alert: '#DC2626',
    alertContainer: '#FEE2E2',
    textPrimary: '#0F1D36',
    textSecondary: '#475E7B',
    scrimDark: '#0A192F',
    quizTileTones: [
      { accent: '#1D4ED8', container: '#EAF1FE', border: '#93B8F7' },
      { accent: '#C26800', container: '#FEF3DC', border: '#F0C16F' },
      { accent: '#6D28D9', container: '#F2EBFE', border: '#C3A3F5' },
      { accent: '#0F766E', container: '#E6F6F4', border: '#7CCAC2' },
    ],
  },
  BOTANICAL_GARDEN: {
    id: 'BOTANICAL_GARDEN',
    displayName: 'Botanik Bahçe',
    subtitle: 'Sıcak krem, orman yeşili ve adaçayı tonları',
    isDark: false,
    background: '#F9F7F2',
    frostSurface: '#F2EFE7',
    cardSurface: '#FFFFFF',
    chamber: '#E9E4D8',
    border: '#D5CEBE',
    primary: '#2D4A3E',
    onPrimary: '#FFFFFF',
    primaryContainer: '#DCE8E1',
    secondary: '#C26145',
    secondaryContainer: '#F8E3DB',
    onSecondary: '#FFFFFF',
    tertiary: '#5B7D55',
    tertiaryContainer: '#E3ECE0',
    success: '#2E6F51',
    alert: '#C53030',
    alertContainer: '#FEE2E2',
    textPrimary: '#1D2D25',
    textSecondary: '#506359',
    scrimDark: '#16241D',
    quizTileTones: [
      { accent: '#1E5A45', container: '#E3F0EA', border: '#86B8A3' },
      { accent: '#B84A32', container: '#FCEAE5', border: '#E19C8C' },
      { accent: '#7A3E65', container: '#F6EAF2', border: '#C995B6' },
      { accent: '#9C6B10', container: '#FBF1DC', border: '#DCC07C' },
    ],
  },
  SUNSET_CORAL: {
    id: 'SUNSET_CORAL',
    displayName: 'Gün Batımı',
    subtitle: 'Sıcak fildişi, mercan kırmızısı ve mürdüm',
    isDark: false,
    background: '#FFF8F3',
    frostSurface: '#FDEEE5',
    cardSurface: '#FFFFFF',
    chamber: '#FCE3D4',
    border: '#EDCBB7',
    primary: '#C84B31',
    onPrimary: '#FFFFFF',
    primaryContainer: '#FCE1DA',
    secondary: '#6B2D5C',
    secondaryContainer: '#F4E2EE',
    onSecondary: '#FFFFFF',
    tertiary: '#D97706',
    tertiaryContainer: '#FEF0D6',
    success: '#0E7490',
    alert: '#B91C1C',
    alertContainer: '#FEE2E2',
    textPrimary: '#2D1914',
    textSecondary: '#6E4E45',
    scrimDark: '#1F100C',
    quizTileTones: [
      { accent: '#C84B31', container: '#FCE8E3', border: '#E69F90' },
      { accent: '#7B2D7A', container: '#F5E6F5', border: '#CFA0CE' },
      { accent: '#0E7490', container: '#E3F4F8', border: '#7EC1D1' },
      { accent: '#B45309', container: '#FEF1D8', border: '#E7BA6B' },
    ],
  },
  OCEAN_DEPTHS: {
    id: 'OCEAN_DEPTHS',
    displayName: 'Okyanus Derinliği',
    subtitle: 'Derin lacivert, deniz köpüğü ve koyu teal',
    isDark: true,
    background: '#1A2332',
    frostSurface: '#1F2B3D',
    cardSurface: '#243247',
    chamber: '#2A3B54',
    border: '#39506E',
    primary: '#44B5B5',
    onPrimary: '#0E1B24',
    primaryContainer: '#1E4352',
    secondary: '#A8DADC',
    secondaryContainer: '#25424D',
    onSecondary: '#0F1E2A',
    tertiary: '#5AD2CC',
    tertiaryContainer: '#1E3C49',
    success: '#4CC9B8',
    alert: '#F87171',
    alertContainer: '#452028',
    textPrimary: '#F1FAEE',
    textSecondary: '#B5C7D3',
    scrimDark: '#0C141F',
    quizTileTones: [
      { accent: '#38C6C6', container: '#17373F', border: '#2D8C8F' },
      { accent: '#F4A261', container: '#3A2B26', border: '#A96D3E' },
      { accent: '#9A9BFF', container: '#272A47', border: '#6567B8' },
      { accent: '#8CE0A8', container: '#1D3730', border: '#4D9A6A' },
    ],
  },
  ARCTIC_AURORA: {
    id: 'ARCTIC_AURORA',
    displayName: 'Kutup Işığı',
    subtitle: 'Gece laciverti, kuzey ışığı yeşili ve lila',
    isDark: true,
    background: '#0F172A',
    frostSurface: '#162038',
    cardSurface: '#1C2944',
    chamber: '#233354',
    border: '#334970',
    primary: '#2DD4BF',
    onPrimary: '#062522',
    primaryContainer: '#123B3F',
    secondary: '#A78BFA',
    secondaryContainer: '#2A244A',
    onSecondary: '#160F2E',
    tertiary: '#38BDF8',
    tertiaryContainer: '#13334B',
    success: '#34D399',
    alert: '#FB7185',
    alertContainer: '#471F2C',
    textPrimary: '#F1F5F9',
    textSecondary: '#AEBDD1',
    scrimDark: '#070B14',
    quizTileTones: [
      { accent: '#34D399', container: '#133834', border: '#2C9C79' },
      { accent: '#A78BFA', container: '#292148', border: '#7B61C4' },
      { accent: '#38BDF8', container: '#123047', border: '#2B8FC0' },
      { accent: '#FB7185', container: '#411F2E', border: '#BF4F65' },
    ],
  },
};

export const THEME_LIST: KlonLabPalette[] = Object.values(APP_THEMES);

const LEGACY_THEME_MAP: Record<string, AppThemeId> = {
  TECH_INNOVATION: 'OCEAN_DEPTHS',
  ROYAL_LAVENDER: 'KLONLAB_COBALT',
};

export function paletteForTheme(themeId?: string | null): KlonLabPalette {
  if (themeId && themeId in APP_THEMES) {
    return APP_THEMES[themeId as AppThemeId];
  }
  if (themeId && themeId in LEGACY_THEME_MAP) {
    return APP_THEMES[LEGACY_THEME_MAP[themeId]];
  }
  return APP_THEMES.KLONLAB_COBALT;
}

export function applyThemeCssVariables(palette: KlonLabPalette): void {
  const root = document.documentElement;
  if (palette.isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.style.setProperty('--kl-bg', palette.background);
  root.style.setProperty('--kl-frost', palette.frostSurface);
  root.style.setProperty('--kl-card', palette.cardSurface);
  root.style.setProperty('--kl-chamber', palette.chamber);
  root.style.setProperty('--kl-border', palette.border);
  root.style.setProperty('--kl-primary', palette.primary);
  root.style.setProperty('--kl-on-primary', palette.onPrimary);
  root.style.setProperty('--kl-primary-container', palette.primaryContainer);
  root.style.setProperty('--kl-secondary', palette.secondary);
  root.style.setProperty('--kl-secondary-container', palette.secondaryContainer);
  root.style.setProperty('--kl-on-secondary', palette.onSecondary);
  root.style.setProperty('--kl-tertiary', palette.tertiary);
  root.style.setProperty('--kl-tertiary-container', palette.tertiaryContainer);
  root.style.setProperty('--kl-success', palette.success);
  root.style.setProperty('--kl-alert', palette.alert);
  root.style.setProperty('--kl-alert-container', palette.alertContainer);
  root.style.setProperty('--kl-text', palette.textPrimary);
  root.style.setProperty('--kl-text-muted', palette.textSecondary);
  root.style.setProperty('--kl-scrim', palette.scrimDark);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', palette.background);
  }
}
