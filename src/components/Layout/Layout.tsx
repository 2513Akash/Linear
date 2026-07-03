import { Box, Drawer } from '@mui/material';
import { ReactNode, useCallback, useState } from 'react';
import DetailsSidebar from '../DetailsSidebar/DetailsSidebar';
import SidebarRail from '../SidebarRail/SidebarRail';
import TopBar from '../TopBar/TopBar';

type LayoutProps = {
  children: ReactNode;
  searchValue: string;
  onSearchChange: (value: string) => void;
};

export default function Layout({
  children,
  searchValue,
  onSearchChange,
}: LayoutProps) {
  const [railDrawerOpen, setRailDrawerOpen] = useState(false);

  const openNavigation = useCallback(() => {
    setRailDrawerOpen(true);
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', color: 'text.secondary' }}>
      {}
      <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
        <SidebarRail />
      </Box>

      {}
      <Drawer
        anchor="left"
        open={railDrawerOpen}
        onClose={() => setRailDrawerOpen(false)}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': {
            width: 240,
            backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#0f172a' : '#f1f5f9',
            backgroundImage: 'none',
            borderRight: 'none',
          },
        }}
      >
        <Box sx={{ width: 240, height: '100%' }}>
          <SidebarRail forceExpanded={true} />
        </Box>
      </Drawer>

      <TopBar searchValue={searchValue} onSearchChange={onSearchChange} onMenuClick={openNavigation} />
      <DetailsSidebar />
      <Box
        component="main"
        sx={{
          display: 'flex',
          height: '100vh',
          ml: { xs: 0, lg: 9 },
          mr: { xs: 0, lg: 9 },
          pt: { xs: 7, lg: 8 },
          px: { xs: 1.25, lg: 0 },
          pb: { xs: 6.5, lg: 1.5 },
          overflow: 'hidden',
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
