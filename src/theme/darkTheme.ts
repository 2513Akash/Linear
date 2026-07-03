import { alpha, createTheme } from '@mui/material/styles';
import bodyDark from '../assets/body-dark.png';

const darkColors = {
  background: 'hsl(219, 94%, 13%)',
  surface: 'rgba(0, 145, 255, 0.102)',
  surfaceStrong: 'rgba(0, 145, 255, 0.20)',
  border: 'rgba(0, 145, 255, 0.15)',
  borderStrong: 'hsl(206, 100%, 34%)',
  body: 'hsl(207, 100%, 81%)',
  heading: 'hsl(207, 100%, 87%)',
  muted: '#4e8dc1',
  primary: 'hsl(213, 83%, 41%)',
};

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: darkColors.primary,
      light: 'hsl(213, 83%, 55%)',
      dark: 'hsl(213, 83%, 25%)',
      contrastText: darkColors.heading,
    },
    background: {
      default: darkColors.background,
      paper: darkColors.surface,
    },
    text: {
      primary: darkColors.heading,
      secondary: darkColors.body,
      disabled: darkColors.muted,
    },
    divider: darkColors.border,
    action: {
      hover: alpha(darkColors.primary, 0.12),
      selected: alpha(darkColors.primary, 0.18),
      disabled: alpha(darkColors.body, 0.32),
      disabledBackground: alpha(darkColors.primary, 0.08),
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
  shadows: [
    'none',
    '0 1px 2px rgba(0, 0, 0, 0.18)',
    '0 8px 30px rgba(0, 8, 24, 0.24)',
    '0 10px 40px rgba(0, 8, 24, 0.28)',
    '0 16px 48px rgba(0, 8, 24, 0.34)',
    '0 20px 60px rgba(0, 8, 24, 0.40)',
    '0 24px 70px rgba(0, 8, 24, 0.44)',
    '0 28px 80px rgba(0, 8, 24, 0.48)',
    '0 32px 90px rgba(0, 8, 24, 0.52)',
    '0 36px 100px rgba(0, 8, 24, 0.56)',
    '0 40px 110px rgba(0, 8, 24, 0.60)',
    '0 44px 120px rgba(0, 8, 24, 0.64)',
    '0 48px 130px rgba(0, 8, 24, 0.68)',
    '0 52px 140px rgba(0, 8, 24, 0.70)',
    '0 56px 150px rgba(0, 8, 24, 0.72)',
    '0 60px 160px rgba(0, 8, 24, 0.74)',
    '0 64px 170px rgba(0, 8, 24, 0.76)',
    '0 68px 180px rgba(0, 8, 24, 0.78)',
    '0 72px 190px rgba(0, 8, 24, 0.80)',
    '0 76px 200px rgba(0, 8, 24, 0.82)',
    '0 80px 210px rgba(0, 8, 24, 0.84)',
    '0 84px 220px rgba(0, 8, 24, 0.86)',
    '0 88px 230px rgba(0, 8, 24, 0.88)',
    '0 92px 240px rgba(0, 8, 24, 0.90)',
    '0 96px 250px rgba(0, 8, 24, 0.92)',
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          minHeight: '100%',
        },
        body: {
          minHeight: '100%',
          backgroundColor: darkColors.background,
          backgroundImage: `url(${bodyDark})`,
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          color: darkColors.body,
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
          backgroundColor: 'hsl(206, 96%, 31%)',
        },
        '.scrollable-container::-webkit-scrollbar-thumb:hover': {
          backgroundColor: '#0091ff !important',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: `1px solid ${darkColors.border}`,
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
          color: darkColors.heading,
          borderRadius: 8,
          transition: 'all 0.15s ease-in-out',
          '&:hover': {
            backgroundColor: 'rgba(0, 145, 255, 0.24)',
            boxShadow: '0 0 0 4px rgba(0, 145, 255, 0.30)',
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          backgroundColor: 'rgba(0, 72, 128, 0.15)',
          color: darkColors.body,
          '& fieldset': {
            borderColor: '#004880',
          },
          '&:hover fieldset': {
            borderColor: '#0065b3',
          },
          '&.Mui-focused fieldset': {
            borderColor: darkColors.primary,
          },
        },
        input: {
          paddingTop: 9,
          paddingBottom: 9,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: '#00518f',
          border: '1px solid rgba(0, 81, 143, 0.35)',
          color: darkColors.heading,
        },
      },
    },
  },
});
