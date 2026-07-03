import { BrowserRouter } from 'react-router-dom';
import { ReactNode } from 'react';
import ThemeProvider from '../../theme/ThemeProvider';

type AppProvidersProps = {
  children: ReactNode;
};

export default function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <BrowserRouter>{children}</BrowserRouter>
    </ThemeProvider>
  );
}
