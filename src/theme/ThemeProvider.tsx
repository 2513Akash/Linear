import { CssBaseline, ThemeProvider as MuiThemeProvider } from '@mui/material';
import { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { darkTheme } from './darkTheme';
import { lightTheme } from './lightTheme';
import { ThemeMode, ThemeModeContext } from './ThemeModeContext';
import bodyLight from '../assets/body-light.jpg';
import bodyDark from '../assets/body-dark.png';

const storageKey = 'linear-theme-mode';

type ThemeProviderProps = {
  children: ReactNode;
};

function readInitialMode(): ThemeMode {
  const storedMode = localStorage.getItem(storageKey);

  if (storedMode === 'light' || storedMode === 'dark') {
    return storedMode;
  }

  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const [mode, setMode] = useState<ThemeMode>(readInitialMode);

  useEffect(() => {
    localStorage.setItem(storageKey, mode);
    const body = document.body;
    if (mode === 'dark') {
      body.style.backgroundColor = '#021840';
      body.style.backgroundImage = `url(${bodyDark})`;
    } else {
      body.style.backgroundColor = '#dbe9f5';
      body.style.backgroundImage = `url(${bodyLight})`;
    }
    body.style.backgroundAttachment = 'fixed';
    body.style.backgroundPosition = 'center';
    body.style.backgroundRepeat = 'no-repeat';
    body.style.backgroundSize = 'cover';
  }, [mode]);

  const theme = useMemo(() => (mode === 'dark' ? darkTheme : lightTheme), [mode]);

  const value = useMemo(
    () => ({
      mode,
      toggleMode: () => setMode((currentMode) => (currentMode === 'dark' ? 'light' : 'dark')),
    }),
    [mode],
  );

  return (
    <ThemeModeContext.Provider value={value}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeModeContext.Provider>
  );
}
