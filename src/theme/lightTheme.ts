import { alpha, createTheme } from '@mui/material/styles';
import bodyLight from '../assets/body-light.jpg';

const lightColors = {
  background: 'hsl(176, 21%, 85%)',
  surface: 'hsla(0, 0%, 100%, 0.60)',
  surfaceStrong: 'hsla(0, 0%, 100%, 0.80)',
  border: 'hsl(202, 70%, 81%)',
  borderStrong: 'rgba(173, 207, 225, 0.70)',
  body: 'hsl(207, 54%, 33%)',
  heading: 'hsl(210, 57%, 26%)',
  muted: '#6a95b9',
  primary: 'hsl(199, 38%, 39%)',
};

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: lightColors.primary,
      light: 'hsl(199, 38%, 55%)',
      dark: 'hsl(199, 38%, 25%)',
      contrastText: '#ffffff',
    },
    background: {
      default: lightColors.background,
      paper: lightColors.surface,
    },
    text: {
      primary: lightColors.heading,
      secondary: lightColors.body,
      disabled: lightColors.muted,
    },
    divider: lightColors.border,
    action: {
      hover: alpha(lightColors.primary, 0.10),
      selected: alpha(lightColors.primary, 0.16),
      disabled: alpha(lightColors.body, 0.34),
      disabledBackground: alpha(lightColors.primary, 0.08),
    },
  },
  typography: {
    fontFamily: '"Roboto Condensed", "Arial Narrow", Roboto, Arial, sans-serif',
    h1: { fontWeight: 500 },
    h2: { fontWeight: 500 },
    h3: { fontWeight: 500 },
    h4: { fontWeight: 500 },
    h5: { fontWeight: 500 },
    h6: { fontWeight: 500 },
    body1: { fontSize: '0.95rem', lineHeight: 1.5 },
    body2: { fontSize: '0.82rem', lineHeight: 1.45 },
    button: { textTransform: 'none', fontWeight: 500 },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          minHeight: '100%',
        },
        body: {
          minHeight: '100%',
          backgroundColor: lightColors.background,
          backgroundImage: `url(${bodyLight})`,
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          color: lightColors.body,
          overflow: 'hidden',
        },
        '#root': {
          minHeight: '100vh',
        },
        '*': {
          boxSizing: 'border-box',
        },
        '.scrollable-container::-webkit-scrollbar': {
          width: 6,
          height: 6,
        },
        '.scrollable-container::-webkit-scrollbar-thumb': {
          backgroundColor: 'transparent',
          borderRadius: 999,
        },
        '.scrollable-container:hover::-webkit-scrollbar-thumb': {
          backgroundColor: 'hsl(180, 17%, 64%)',
        },
        '.scrollable-container::-webkit-scrollbar-thumb:hover': {
          backgroundColor: '#66abb5 !important',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: `1px solid ${lightColors.border}`,
          backdropFilter: 'blur(22px)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: lightColors.heading,
          borderRadius: 8,
          transition: 'all 0.15s ease-in-out',
          '&:hover': {
            backgroundColor: 'rgba(103, 165, 173, 0.10)',
            boxShadow: '0 0 0 4px rgba(103, 165, 173, 0.18)',
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          backgroundColor: 'rgba(115, 186, 226, 0.20)',
          color: lightColors.body,
          '& fieldset': {
            borderColor: 'rgba(115, 186, 226, 0.40)',
          },
          '&:hover fieldset': {
            borderColor: 'rgba(115, 186, 226, 0.60)',
          },
          '&.Mui-focused fieldset': {
            borderColor: lightColors.primary,
          },
        },
        input: {
          paddingTop: 9,
          paddingBottom: 9,
        },
      },
    },
  },
});
