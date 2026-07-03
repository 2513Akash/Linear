import { useState } from 'react';
import { ChevronRight, MoreHorizontal } from 'lucide-react';
import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography, Collapse } from '@mui/material';
import { sections } from './sidebarRailConfig';
import logoUrl from '../../assets/logo.svg';

type SidebarRailProps = {
  forceExpanded?: boolean;
};

export default function SidebarRail({ forceExpanded = false }: SidebarRailProps) {
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({});

  const handleSubmenuToggle = (label: string) => {
    setOpenSubmenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <Box
      component="aside"
      className="rail-container"
      sx={(theme) => ({
        position: forceExpanded ? 'relative' : 'fixed',
        zIndex: 1300,
        left: 0,
        top: 0,
        height: '100vh',
        p: 1,
        borderRight: 'none',
        overflowX: 'hidden',
        overflowY: 'auto',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
          display: 'none',
        },
        transition: theme.transitions.create(['width', 'box-shadow', 'background-color', 'border-radius'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.short,
        }),

        ...(forceExpanded ? {
          width: 240,
          backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.05)' : 'hsla(0, 0%, 100%, 0.30)',
          borderRadius: '0 12px 12px 0',
          boxShadow: theme.palette.mode === 'dark'
             ? '0 0 0 1px rgba(0, 145, 255, 0.15), 2px 0 12px rgba(0, 0, 0, 0.20)'
             : '0 0 0 1px rgba(255, 255, 255, 0.50), 2px 0 8px rgba(0, 0, 0, 0.04)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          '& .rail-text': { display: 'block', opacity: 1 },
          '& .rail-header': { display: 'block', opacity: 1 },
          '& .rail-dots': { display: 'none', opacity: 0 },
          '& .rail-icon': { marginRight: '8px' },
          '& .rail-logo-icon': { marginRight: '10px' },
          '& .rail-caret': { display: 'inline-flex', opacity: 1 },
          '& .rail-submenu': { display: 'block' },
        } : {
          width: 72,
          backgroundColor: 'transparent',
          '&:hover': {
            width: 240,
            borderRadius: '0 12px 12px 0',
            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.05)' : 'hsla(0, 0%, 100%, 0.30)',
            boxShadow: theme.palette.mode === 'dark'
              ? '0 0 0 1px rgba(0, 145, 255, 0.15), 2px 0 12px rgba(0, 0, 0, 0.20)'
              : '0 0 0 1px rgba(255, 255, 255, 0.50), 2px 0 8px rgba(0, 0, 0, 0.04)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            '& .rail-text': { display: 'block', opacity: 1 },
            '& .rail-header': { display: 'block', opacity: 1 },
            '& .rail-dots': { display: 'none', opacity: 0 },
            '& .rail-icon': { marginRight: '8px' },
            '& .rail-logo-icon': { marginRight: '10px' },
            '& .rail-caret': { display: 'inline-flex', opacity: 1 },
            '& .rail-submenu': { display: 'block' },
          }
        }),

        '& .rail-text': {
          display: forceExpanded ? 'block' : 'none',
          opacity: forceExpanded ? 1 : 0,
          transition: theme.transitions.create(['opacity', 'display'], { duration: theme.transitions.duration.shorter }),
        },
        '& .rail-header': {
          display: forceExpanded ? 'block' : 'none',
          opacity: forceExpanded ? 1 : 0,
          transition: theme.transitions.create(['opacity', 'display'], { duration: theme.transitions.duration.shorter }),
        },
        '& .rail-dots': {
          display: forceExpanded ? 'none' : 'flex',
          opacity: forceExpanded ? 0 : 1,
          transition: theme.transitions.create(['opacity', 'display'], { duration: theme.transitions.duration.shorter }),
        },
        '& .rail-caret': {
          display: forceExpanded ? 'inline-flex' : 'none',
          opacity: forceExpanded ? 1 : 0,
          transition: theme.transitions.create(['opacity', 'display'], { duration: theme.transitions.duration.shorter }),
        },
        '& .rail-icon': {
          marginRight: forceExpanded ? '8px' : '0px',
          transition: theme.transitions.create('margin-right', { duration: theme.transitions.duration.shorter }),
        },
        '& .rail-logo-icon': {
          marginRight: forceExpanded ? '10px' : '0px',
          transition: theme.transitions.create('margin-right', { duration: theme.transitions.duration.shorter }),
        },
        '& .rail-submenu': {
          display: 'none',
        },
      })}
    >
      {}
      <Box sx={{ display: forceExpanded ? 'flex' : { xs: 'none', lg: 'flex' }, flexDirection: 'column', height: '100%' }}>
        {}
        <Box
          component="a"
          href="/"
          sx={{
            mx: 1.25,
            mb: 2.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: forceExpanded ? 'flex-start' : 'center',
            '.rail-container:hover &': {
              justifyContent: 'flex-start',
            },
            textDecoration: 'none',
            height: 50,
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          <Box
            component="img"
            src={logoUrl}
            className="rail-logo-icon"
            alt="Linear Logo"
            sx={{
              width: 18,
              height: 18,
              flexShrink: 0,
            }}
          />

          {}
          <Typography
            className="rail-text"
            variant="h6"
            sx={{
              flexShrink: 1,
              minWidth: 0,
              overflow: 'hidden',
              fontSize: '17px',
              fontWeight: 800,
              letterSpacing: '-0.3px',
              fontFamily: '"Roboto Condensed", "Arial Narrow", Roboto, sans-serif',
              background: 'linear-gradient(135deg, #0762b7 0%, #22a279 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              color: 'transparent',
              whiteSpace: 'nowrap',
            }}
          >
            Linear Admin
          </Typography>
        </Box>

        {}
        {sections.map((section) => (
          <Box key={section.title} sx={{ mb: 2.2 }}>
            <Box sx={{ position: 'relative', height: 24, mb: 0.8, display: { xs: 'none', lg: 'block' } }}>
              {}
              <Typography
                className="rail-header"
                variant="body2"
                sx={{
                  position: 'absolute',
                  left: 8,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'text.disabled',
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  whiteSpace: 'nowrap',
                  opacity: 0,
                  transition: 'opacity 0.15s ease-in-out',
                }}
              >
                {section.title}
              </Typography>
              {}
              <Box
                className="rail-dots"
                sx={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  color: 'text.disabled',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: 1,
                  transition: 'opacity 0.15s ease-in-out',
                }}
              >
                <MoreHorizontal size={14} />
              </Box>
            </Box>
            <List disablePadding>
              {section.items.map((item) => (
                <Box key={item.label}>
                  <ListItemButton
                    selected={item.active}
                    onClick={() => item.expandable && handleSubmenuToggle(item.label)}
                    component={item.expandable ? 'div' : 'a'}
                    href={item.expandable ? undefined : item.href}
                    sx={(theme) => ({
                      minHeight: 36,
                      borderRadius: 999,
                      justifyContent: forceExpanded ? 'flex-start' : 'center',
                      px: forceExpanded ? 1.25 : 0,
                      py: 0.8,
                      '.rail-container:hover &': {
                        justifyContent: 'flex-start',
                        px: 1.25,
                        py: 0.8,
                      },
                      mb: 0.25,
                      color: item.active
                        ? (theme.palette.mode === 'dark' ? 'hsl(209, 100%, 66%)' : 'hsl(187, 45%, 38%)')
                        : 'text.secondary',
                      position: 'relative',
                      backgroundColor: 'transparent !important',

                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        inset: 0,
                        zIndex: -1,
                        borderRadius: 999,
                        background: theme.palette.mode === 'dark'
                          ? 'linear-gradient(to right, rgba(0, 145, 255, 0.25), rgba(0, 145, 255, 0.05))'
                          : 'linear-gradient(to right, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.3))',
                        boxShadow: theme.palette.mode === 'dark'
                          ? '0 0 0 3px rgba(0, 145, 255, 0.10)'
                          : '0 0 0 3px rgba(255, 255, 255, 0.3)',
                        transform: 'scale(0.9)',
                        opacity: 0,
                        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      },

                      '&.Mui-selected': {
                        color: theme.palette.mode === 'dark' ? 'hsl(209, 100%, 66%)' : 'hsl(187, 45%, 38%)',
                      },

                      '.rail-container:hover &.Mui-selected::before': {
                        transform: 'scale(0.9)',
                        opacity: 0, 
                      },

                      '&:hover': {
                        color: item.active
                          ? (theme.palette.mode === 'dark' ? 'hsl(209, 100%, 66%)' : 'hsl(187, 45%, 38%)')
                          : 'text.primary',
                      },

                      '.rail-container:hover &:hover::before': {
                        background: theme.palette.mode === 'dark'
                          ? 'linear-gradient(to right, rgba(0, 145, 255, 0.20), rgba(0, 145, 255, 0.03))'
                          : 'linear-gradient(to right, rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.25))',
                        boxShadow: theme.palette.mode === 'dark'
                          ? '0 0 0 3px rgba(0, 145, 255, 0.08)'
                          : '0 0 0 3px rgba(255, 255, 255, 0.2)',
                        transform: item.active ? 'scale(0.9)' : 'scale(1)',
                        opacity: item.active ? 0 : 1, 
                      },
                    })}
                  >
                    <ListItemIcon
                      className="rail-icon"
                      sx={{
                        minWidth: 32,
                        color: 'inherit',
                        display: 'flex',
                        justifyContent: 'center',
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText
                      className="rail-text"
                      primary={item.label}
                      primaryTypographyProps={{
                        fontSize: 14,
                        noWrap: true,
                      }}
                    />
                    {item.expandable && (
                      <ChevronRight
                        className="rail-caret"
                        size={16}
                        style={{
                          color: 'inherit',
                          transform: openSubmenus[item.label] ? 'rotate(90deg)' : 'none',
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    )}
                  </ListItemButton>

                  {item.subItems && (
                    <Collapse
                      in={openSubmenus[item.label]}
                      timeout="auto"
                      unmountOnExit
                      className="rail-submenu"
                      sx={{
                        mt: 0.5,
                        mb: 1.5,
                        background: (theme) => theme.palette.mode === 'dark'
                          ? 'linear-gradient(to bottom, rgba(0, 145, 255, 0.08), rgba(0, 145, 255, 0))'
                          : 'linear-gradient(to bottom, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0))',
                        borderRadius: '12px',
                        mx: 2,
                        px: 1,
                        py: 0.5,
                      }}
                    >
                      <List disablePadding>
                        {item.subItems.map((subItem) => (
                          <ListItemButton
                            key={subItem.label}
                            component="a"
                            href={subItem.href}
                            sx={{
                              py: 0.5,
                              px: 2,
                              borderRadius: 999,
                              color: 'text.secondary',
                              backgroundColor: 'transparent !important',
                              '&:hover': {
                                backgroundColor: (theme) => theme.palette.mode === 'dark'
                                  ? 'rgba(0, 145, 255, 0.08) !important'
                                  : 'rgba(255, 255, 255, 0.40) !important',
                                color: 'text.primary',
                              },
                            }}
                          >
                            <ListItemText
                              primary={subItem.label}
                              primaryTypographyProps={{
                                fontSize: 15,
                                fontWeight: 500,
                              }}
                            />
                          </ListItemButton>
                        ))}
                      </List>
                    </Collapse>
                  )}
                </Box>
              ))}
            </List>
          </Box>
        ))}
      </Box>
    </Box>
  );
}