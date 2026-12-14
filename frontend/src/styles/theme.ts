import {
  ActionIcon,
  Badge,
  Button,
  createTheme,
  type CSSVariablesResolver,
  Input,
  type MantineColorsTuple,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import classes from './theme.module.css';

const yellow: MantineColorsTuple = [
  '#fefce8',
  '#fef9c3',
  '#fef3a1',
  '#fef08a',
  '#fde96c',
  '#fde047',
  '#fcd93a',
  '#fbd327',
  '#facc15',
  '#eab308',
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
  primaryShade: 8,
  autoContrast: true,
  cursorType: 'pointer',
  defaultRadius: 'xs',
  fontFamily: 'Saira, system-ui, sans-serif',
  headings: {
    fontFamily: "'Saira Condensed', Saira, system-ui, sans-serif",
    fontWeight: '700',
  },
  components: {
    // Mantine applies autoContrast only when a variant is set (without it, filled text stays white on yellow).
    ActionIcon: ActionIcon.extend({ defaultProps: { variant: 'filled' } }),
    Badge: Badge.extend({ defaultProps: { variant: 'filled' } }),
    Button: Button.extend({ defaultProps: { variant: 'filled' } }),
    DatePickerInput: DatePickerInput.extend({
      classNames: { input: classes.pickerInput },
    }),
    Input: Input.extend({ classNames: { input: classes.input } }),
    Text: Text.extend({ styles: { root: { overflowWrap: 'anywhere' } } }),
    ThemeIcon: ThemeIcon.extend({ defaultProps: { variant: 'filled' } }),
    Title: Title.extend({
      styles: {
        root: {
          textTransform: 'uppercase',
          letterSpacing: '0.02em',
          overflowWrap: 'anywhere',
        },
      },
    }),
  },
});

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {},
  light: {},
  dark: { '--mantine-color-anchor': 'var(--mantine-primary-color-filled)' },
});
