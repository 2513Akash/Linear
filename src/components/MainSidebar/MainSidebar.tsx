import { Box, Divider, List, ListItemButton, Typography } from '@mui/material';
import { sections } from './mainSidebarConfig';

type MainSidebarProps = {
  open: boolean;
  onClose: () => void;
};

export default function MainSidebar({ open, onClose }: MainSidebarProps) {
  return (
    <Box
      className="scrollable-container"
      component="aside"
      onClick={onClose}
      sx={(theme) => ({
        position: { xs: 'fixed', md: 'relative' },
        zIndex: { xs: 1250, md: 1 },
        flex: { xs: 'none', md: '0 0 240px' },
        width: 240,
        minWidth: 240,
        height: '100%',
        transform: { xs: open ? 'translateX(0)' : 'translateX(-260px)', md: 'none' },
        transition: theme.transitions.create('transform', { duration: theme.transitions.duration.shorter }),
        backgroundColor: {
          xs: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.10)' : 'rgba(255, 255, 255, 0.68)',
          md: 'transparent',
        },
        border: 'none',
        borderRight: 'none',
        borderRadius: { xs: '0 12px 12px 0', md: 0 },
        backdropFilter: { xs: 'blur(24px)', md: 'none' },
        overflowY: 'auto',
        px: { xs: 1.5, md: 0.5 },
        pt: { xs: 3, md: 2 },
        pb: 2,
      })}
    >
      {sections.map((section, sectionIndex) => (
        <Box key={section.title} sx={{ mb: 3 }}>
          {sectionIndex > 0 && <Divider sx={{ mb: 1.2, borderColor: 'transparent' }} />}
          <Typography
            variant="body2"
            sx={{
              px: 1.25, 
              mb: 0.75, 
              color: 'text.disabled',
              fontSize: 12, 
              fontWeight: 500,
            }}
          >
            {section.title}
          </Typography>
          <List disablePadding sx={{ width: '100%' }}>
            {section.items.map((item) => (
              <ListItemButton
                key={item.label}
                selected={item.selected}
                sx={(theme) => ({
                  minHeight: 36,
                  borderRadius: '6px', 
                  px: 1.25, 
                  py: 1.25, 
                  mb: '1px', 
                  color: 'text.primary', 
                  backgroundColor: 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  '&.Mui-selected': {
                    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.20)' : 'hsla(187, 30%, 54%, 0.20)',
                  },
                  '&:hover': {
                    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.10)' : 'hsla(187, 30%, 54%, 0.10)',
                  },
                  '&.Mui-selected:hover': {
                    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.20)' : 'hsla(187, 30%, 54%, 0.20)',
                  },
                })}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 1.5, 
                    flexShrink: 0,
                    color: item.color ?? 'inherit',
                  }}
                >
                  {item.icon}
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: '15px',
                    fontWeight: 500,
                    lineHeight: 1,
                    flexGrow: 1,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.label}
                </Typography>
              </ListItemButton>
            ))}
          </List>
        </Box>
      ))}
    </Box>
  );
}
