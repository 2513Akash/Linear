import { useLocation, Link } from 'react-router-dom';
import { Box, Typography, Button, styled } from '@mui/material';
import { ArrowLeft, Construction } from 'lucide-react';
import { useState } from 'react';
import Layout from '../Layout/Layout';

const GlassPanel = styled(Box)(({ theme }) => ({
  borderRadius: '12px',
  border: '1px solid #ffffff12',
  padding: '40px',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  width: '100%',
  backgroundColor: theme.palette.mode === 'dark' ? '#0091ff0d' : 'hsla(0,0%,100%,0.3)',
  boxShadow: theme.palette.mode === 'dark' ? '0 0 0 1px rgba(0,145,255,.15)' : '0 0 0 1px rgba(255,255,255,.5)',
  backdropFilter: 'blur(22px)',
}));

const pathToTitle: Record<string, string> = {
  '/crm': 'CRM Dashboard',
  '/analytics': 'Analytics Dashboard',
  '/project-management': 'Project Management',
  '/email-marketing': 'Email Marketing',
  '/user/profile': 'User Profile',
  '/user/timeline': 'User Timeline',
  '/user/connections': 'User Connections',
  '/file-manager': 'File Manager',
  '/mail': 'Mail View',
  '/messages': 'Messages View',
  '/todo': 'Todo Lists',
  '/calendar': 'Calendar',
  '/sample-pages/invoice': 'Invoice Sample',
  '/sample-pages/pricing-table': 'Pricing Table',
  '/sample-pages/search-results': 'Search Results',
  '/sample-pages/faq': 'FAQ',
  '/sample-pages/teams': 'Teams',
  '/sample-pages/login': 'Login View',
  '/sample-pages/register': 'Register View',
  '/sample-pages/forgot-password': 'Forgot Password',
  '/sample-pages/coming-soon': 'Coming Soon',
  '/sample-pages/error': 'Error Sample',
  '/content/typography': 'Typography Content',
  '/content/icons': 'Icons Content',
  '/content/tables': 'Tables Content',
  '/forms': 'Forms Components',
  '/charts': 'Charts Library',
};

export default function PlaceholderPage() {
  const location = useLocation();
  const [searchValue, setSearchValue] = useState('');
  const title = pathToTitle[location.pathname] || 'Dashboard Module';

  return (
    <Layout
      searchValue={searchValue}
      onSearchChange={setSearchValue}
    >
      <GlassPanel>
        <Box
          sx={(theme) => ({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 72,
            height: 72,
            borderRadius: '50%',
            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.15)' : 'rgba(0, 0, 0, 0.04)',
            color: theme.palette.mode === 'dark' ? 'hsl(209, 100%, 66%)' : 'hsl(187, 45%, 38%)',
            mb: 3,
          })}
        >
          <Construction size={36} />
        </Box>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1, letterSpacing: '-0.02em' }}>
          {title}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 450, fontSize: '15px' }}>
          This page is currently under development. Please check back later or return to the active contacts directory view.
        </Typography>
        <Button
          component={Link}
          to="/contacts?contact=1"
          variant="contained"
          color="primary"
          startIcon={<ArrowLeft size={16} />}
          sx={(theme) => ({
            textTransform: 'none',
            fontSize: 14,
            fontWeight: 500,
            borderRadius: 1.5,
            px: 2.5,
            py: 1,
            boxShadow: theme.palette.mode === 'dark' ? '0 4px 12px rgba(0, 145, 255, 0.25)' : '0 4px 12px rgba(0, 0, 0, 0.08)',
          })}
        >
          Back to Contacts
        </Button>
      </GlassPanel>
    </Layout>
  );
}
