import { Moon, Sun } from 'lucide-react';
import { IconButton } from '@mui/material';
import { useThemeMode } from '../../theme';

export default function ThemeSwitcher() {
  const { mode, toggleMode } = useThemeMode();
  const label = mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <IconButton aria-label={label} onClick={toggleMode} size="small">
      {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </IconButton>
  );
}
