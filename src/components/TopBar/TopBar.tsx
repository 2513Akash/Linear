import { Plus, Info, AlignJustify, CircleEllipsis, Settings } from 'lucide-react';
import { AppBar, Box, Button, IconButton, Toolbar, Typography } from '@mui/material';

type TopBarProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onMenuClick: () => void;
};

export default function TopBar({ searchValue, onSearchChange, onMenuClick }: TopBarProps) {
  return (
    <AppBar
      elevation={0}
      position="fixed"
      sx={{
        left: { xs: 0, lg: 72 },
        right: { xs: 0, lg: 72 },
        width: { xs: '100%', lg: 'auto' },
        height: { xs: 56, sm: 64 }, 
        backgroundColor: 'transparent',
        backgroundImage: 'none',
        border: 'none',
        borderBottom: 'none',
        backdropFilter: 'none',
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          minHeight: { xs: 56, sm: 64 },
          px: 1.5, 
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {}
        <IconButton
          aria-label="Open navigation"
          onClick={onMenuClick}
          sx={(theme) => ({
            display: { xs: 'inline-flex', lg: 'none' },
            width: 36,
            height: 36,
            borderRadius: 1.5, 
            color: 'text.primary',
            mr: 1.5, 
            transition: 'all 0.3s ease-in-out',
            '&:hover': {
              backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.24)' : '#ffffff',
              boxShadow: theme.palette.mode === 'dark'
                ? '0 0 0 3px rgba(0, 145, 255, 0.15)'
                : '0 0 0 3px rgba(255, 255, 255, 0.30)',
            },
          })}
        >
          <AlignJustify size={20} />
        </IconButton>

        <Typography
          variant="h6"
          component="h2"
          sx={{
            fontSize: 16,
            fontWeight: 500,
            color: 'text.primary',
            mr: 4, 
            lineHeight: 1,
          }}
        >
          Contacts
        </Typography>

        {}
        <Box
          sx={{
            position: 'relative',
            display: { xs: 'none', md: 'block' },
            width: { md: 280, lg: 384 }, 
          }}
        >
          <Box
            component="svg"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            sx={{
              position: 'absolute',
              left: 16, 
              top: '50%',
              width: 16, 
              height: 16,
              transform: 'translateY(-50%)',
              color: 'text.secondary',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </Box>
          <Box
            component="input"
            type="search"
            placeholder="Search Contacts..."
            value={searchValue}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) => onSearchChange(event.target.value)}
            sx={(theme) => ({
              height: 40, 
              width: '100%',
              borderRadius: 999, 
              border: '1px solid',
              borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.60)', 
              backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.05)' : 'rgba(255, 255, 255, 0.20)', 
              paddingRight: '40px', 
              paddingLeft: '40px', 
              fontSize: '15px', 
              color: theme.palette.text.primary,
              outline: 'none',
              fontFamily: 'inherit',
              transition: 'all 0.2s ease-in-out',
              '&::placeholder': {
                color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)', 
              },
              '&:focus': {
                borderColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.90)', 
                boxShadow: theme.palette.mode === 'dark'
                  ? '0 0 0 3px rgba(0, 145, 255, 0.10)' 
                  : '0 0 0 3px rgba(255, 255, 255, 0.20)', 
              },
            })}
          />
          <Box
            component="kbd"
            sx={(theme) => ({
              position: 'absolute',
              right: 16, 
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
              userSelect: 'none',
              zIndex: 1,
              fontFamily: 'inherit',
              fontSize: '11px',
              fontWeight: 500,
              color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)',
              background: 'none',
              border: 'none',
              padding: 0,
              margin: 0,
              boxShadow: 'none',
            })}
          >
            ⌘K
          </Box>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, ml: 2 }}>
          <IconButton
            aria-label="Information"
            sx={(theme) => ({
              display: { xs: 'none', sm: 'inline-flex' },
              width: 36,
              height: 36,
              borderRadius: 1.5,
              color: 'text.primary',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.24)' : '#ffffff',
                boxShadow: theme.palette.mode === 'dark'
                  ? '0 0 0 3px rgba(0, 145, 255, 0.15)'
                  : '0 0 0 3px rgba(255, 255, 255, 0.30)',
              },
            })}
          >
            <Info size={18} />
          </IconButton>

          <IconButton
            aria-label="Settings"
            sx={(theme) => ({
              display: { xs: 'none', sm: 'inline-flex' },
              width: 36,
              height: 36,
              borderRadius: 1.5,
              color: 'text.primary',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.24)' : '#ffffff',
                boxShadow: theme.palette.mode === 'dark'
                  ? '0 0 0 3px rgba(0, 145, 255, 0.15)'
                  : '0 0 0 3px rgba(255, 255, 255, 0.30)',
              },
            })}
          >
            <Settings size={18} />
          </IconButton>

          <IconButton
            aria-label="More Options"
            sx={(theme) => ({
              width: 36,
              height: 36,
              borderRadius: 1.5,
              color: 'text.primary',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.24)' : '#ffffff',
                boxShadow: theme.palette.mode === 'dark'
                  ? '0 0 0 3px rgba(0, 145, 255, 0.15)'
                  : '0 0 0 3px rgba(255, 255, 255, 0.30)',
              },
            })}
          >
            <CircleEllipsis size={18} />
          </IconButton>
        </Box>

        {}
        <Button
          variant="outlined"
          sx={(theme) => ({
            height: 36,
            borderRadius: 999, 
            border: '1.5px solid currentColor',
            textTransform: 'none',
            fontSize: '15px',
            fontWeight: 500,
            px: 2,
            ml: 1.5, 
            color: theme.palette.mode === 'dark' ? 'hsl(209, 100%, 66%)' : 'hsl(209, 88%, 46%)',
            borderColor: 'currentColor',
            backgroundColor: 'transparent',
            transition: 'all 0.2s ease-in-out',
            '&:hover': {
              borderColor: 'currentColor',
              backgroundColor: 'transparent',
              boxShadow: theme.palette.mode === 'dark'
                ? '0 0 0 3px rgba(0, 145, 255, 0.10)'
                : '0 0 0 3px rgba(14, 118, 220, 0.10)',
            },
            '& .MuiButton-startIcon': {
              marginRight: 0.5,
              marginLeft: -0.25,
            },
          })}
          startIcon={<Plus size={16} />}
        >
          Create
          <Box component="span" sx={{ display: { xs: 'none', lg: 'inline' }, ml: 0.5 }}>
            Contact
          </Box>
        </Button>
      </Toolbar>
    </AppBar>
  );
}
