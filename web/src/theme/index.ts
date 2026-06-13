import { MantineThemeOverride } from '@mantine/core';

// FiveZ clan palette restyle (report-menu fazon): dark browns + orange accent,
// sharp corners. Recolours every ox_lib UI (notify, context menu, dialogs,
// progress, menu, etc.) at the theme level.
export const theme: MantineThemeOverride = {
  colorScheme: 'dark',
  fontFamily: 'Roboto',
  defaultRadius: 0,
  primaryColor: 'fivez',
  primaryShade: 6,
  white: '#e6e1d6',
  black: '#1c1916',
  shadows: { sm: '1px 1px 3px rgba(0, 0, 0, 0.6)' },
  colors: {
    // accent orange (index 6 = #cf6a2e)
    fivez: ['#f9e9dd', '#efc7a8', '#e5a473', '#dd8344', '#d6722f', '#d06e2e', '#cf6a2e', '#b85a25', '#9c4f22', '#7e3f1b'],
    // clan browns: dark[0..2] text, [4] line, [6] surface, [7] panel bg
    dark: ['#e6e1d6', '#cdc8bd', '#8d8678', '#6b655a', '#464037', '#2b2723', '#211d19', '#1c1916', '#161310', '#0f0d0b'],
  },
  components: {
    Button: {
      styles: {
        root: {
          border: 'none',
        },
      },
    },
  },
};
