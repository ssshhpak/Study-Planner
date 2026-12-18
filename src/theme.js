import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import { Platform } from 'react-native';

export const palettes = {
  light: {
    background: '#F5F7F4', card: '#FFFFFF', text: '#26332F', muted: '#77827D',
    accent: '#55796D', accentText: '#FFFFFF', accentSoft: '#E8F1EC', border: '#E2E9E4', danger: '#B96764',
    green: '#4F806D', greenSoft: '#E8F2ED', orange: '#B77D50', orangeSoft: '#F7EEE4',
    input: '#F8FAF8', surfaceAlt: '#E9EEEA', cardBorder: '#EDF0EC', radioBorder: '#C7D0C9', delete: '#A0AAA4', track: '#E5EBE6', hero: '#55796D', heroMuted: '#E1ECE6',
  },
  dark: {
    background: '#141A18', card: '#202925', text: '#EEF3EF', muted: '#A0ADA5',
    accent: '#8CC4AA', accentText: '#17221C', accentSoft: '#2D4037', border: '#35423B', danger: '#EF8B86',
    green: '#8CC4AA', greenSoft: '#2D4037', orange: '#E2AC78', orangeSoft: '#46382B',
    input: '#19211D', surfaceAlt: '#29332E', cardBorder: '#303B35', radioBorder: '#65736B', delete: '#89968E', track: '#344039', hero: '#2F5849', heroMuted: '#D3E6DC',
  },
};

export const colors = palettes.light;

export const getNavigationTheme = (palette, dark) => ({
  ...(dark ? DarkTheme : DefaultTheme),
  dark,
  colors: {
    ...(dark ? DarkTheme.colors : DefaultTheme.colors),
    background: palette.background, card: palette.card, text: palette.text, primary: palette.accent, border: palette.border,
  },
});

export const getShadow = (dark = false) => Platform.select({
  ios: { shadowColor: '#000000', shadowOpacity: dark ? 0.18 : 0.045, shadowRadius: 10, shadowOffset: { width: 0, height: 3 } },
  android: { elevation: dark ? 0 : 1 },
  default: {},
});

export const shadow = getShadow(false);

export const subjectColors = {
  math: '#647EAD', english: '#B77D50', programming: '#4F806D', history: '#A66F83', other: '#73847B',
};
