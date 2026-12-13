import { createTheme, type MantineColorsTuple, Title } from '@mantine/core';

const yellow: MantineColorsTuple = [
  '#fefce8',
  '#fef9c3',
  '#fef08a',
  '#fde047',
  '#facc15',
  '#eab308',
  '#ca8a04',
  '#a16207',
  '#854d0e',
  '#713f12',
];

const dark: MantineColorsTuple = [
  '#eef0f4',
  '#c9cdd5',
  '#9aa1ad',
  '#6b7280',
  '#2f343e',
  '#262a33',
  '#181b21',
  '#0f1115',
  '#090a0d',
  '#050608',
];

export const theme = createTheme({
  colors: { yellow, dark },
  primaryColor: 'yellow',
  primaryShade: 4,
  autoContrast: true,
  fontFamily: 'Saira, system-ui, sans-serif',
  headings: {
    fontFamily: "'Saira Condensed', Saira, system-ui, sans-serif",
    fontWeight: '700',
  },
  components: {
    Title: Title.extend({
      styles: { root: { textTransform: 'uppercase', letterSpacing: '0.02em' } },
    }),
  },
});
