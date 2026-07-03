import { CheckSquare, Moon, Sun, Bell, Search } from 'lucide-react';
import { Avatar, Box, IconButton, Stack, alpha } from '@mui/material';
import { useThemeMode } from '../../theme';
import flagImg from '../../assets/flag.png';

const actions = [
  { 
    label: 'Language', 
    icon: (
      <Box
        component="img"
        src={flagImg}
        alt="UK Flag"
        sx={{
          width: 20,
          height: 20,
          borderRadius: '50%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    ) 
  },
  { label: 'Search', icon: <Search size={18} /> },
  { label: 'Notifications', icon: <Bell size={18} /> },
  { label: 'Approvals', icon: <CheckSquare size={18} /> },
  { label: 'Display', icon: <Moon size={18} /> },
];

export default function DetailsSidebar() {
  const { mode, toggleMode } = useThemeMode();

  return (
    <Box
      component="aside"
      sx={{
        display: { xs: 'none', lg: 'block' },
        position: 'fixed',
        zIndex: 1200,
        top: 0,
        right: 0,
        bottom: 0,
        width: 72,
        border: 'none',
      }}
    >
      <Box
        sx={{
          height: 64, 
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <IconButton
          aria-label="User Profile"
          sx={(theme) => ({
            width: 48,
            height: 48,
            borderRadius: '50%', 
            p: 0,
            transition: 'all 0.3s ease-in-out',
            '&:hover': {
              backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.24)' : '#ffffff',
              boxShadow: theme.palette.mode === 'dark'
                ? '0 0 0 3px rgba(0, 145, 255, 0.15)'
                : '0 0 0 3px rgba(255, 255, 255, 0.30)',
            },
          })}
        >
          <Avatar
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80"
            alt="User Profile"
            sx={{
              width: 36,
              height: 36,
              border: (theme) => `1px solid ${alpha(theme.palette.primary.main, 0.35)}`,
            }}
          />
        </IconButton>
      </Box>

      <Stack alignItems="center" spacing={2.1} sx={{ mt: 1.5 }}>
        {actions.map((action) => {
          const isDisplay = action.label === 'Display';
          const icon = isDisplay
            ? (mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />)
            : action.icon;
          const onClick = isDisplay ? toggleMode : undefined;
          const label = isDisplay
            ? (mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme')
            : action.label;

          return (
            <IconButton
              key={action.label}
              aria-label={label}
              onClick={onClick}
              sx={(theme) => ({
                width: 36,
                height: 36,
                borderRadius: 1.5, 
                color: theme.palette.text.primary,
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.24)' : '#ffffff',
                  boxShadow: theme.palette.mode === 'dark'
                    ? '0 0 0 3px rgba(0, 145, 255, 0.15)'
                    : '0 0 0 3px rgba(255, 255, 255, 0.30)',
                },
              })}
            >
              {icon}
            </IconButton>
          );
        })}
      </Stack>
    </Box>
  );
}
