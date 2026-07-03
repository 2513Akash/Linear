import { Box, Button, styled } from '@mui/material';
import { useState, useRef, useEffect } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import Layout from '../../../components/Layout/Layout';
import MainSidebar from '../../../components/MainSidebar/MainSidebar';
import ContactProfile from '../components/ContactProfile';
import ContactsList from '../components/ContactsList';
import { useContacts } from '../hooks/useContacts';

const GlassContainer = styled(Box)(({ theme }) => ({
  borderRadius: '12px',
  border: '1px solid #ffffff12',
  padding: '12px',
  height: '100%',
  display: 'flex',
  gap: theme.spacing(2.5),
  position: 'relative',
  width: '100%',
  backgroundColor: theme.palette.mode === 'dark' ? '#0091ff0d' : 'hsla(0,0%,100%,0.3)',
  boxShadow: theme.palette.mode === 'dark' ? '0 0 0 1px rgba(0,145,255,.15)' : '0 0 0 1px rgba(255,255,255,.5)',
  backdropFilter: 'blur(22px)',
  overflow: 'hidden',
  [theme.breakpoints.down('md')]: {
    gap: 0,
    padding: 0,
    overflowX: 'auto',
    overflowY: 'hidden',
    scrollSnapType: 'x mandatory',
    backgroundColor: 'transparent',
    boxShadow: 'none',
    backdropFilter: 'none',
    borderRadius: 0,
    border: 'none',
    '& > section': {
      scrollSnapAlign: 'start',
    },
  },
}));

export default function ContactsPage() {
  const [searchValue, setSearchValue] = useState('');
  const [navigationOpen, setNavigationOpen] = useState(false);
  const { contacts, selectedContact, selectContact } = useContacts(searchValue);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedContact && containerRef.current) {
      const container = containerRef.current;
      const isMobile = window.innerWidth < 900; 
      if (isMobile) {
        setTimeout(() => {
          container.scrollTo({
            left: container.scrollWidth,
            behavior: 'smooth',
          });
        }, 50);
      }
    }
  }, [selectedContact]);

  const handleBack = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        left: 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <Layout
      searchValue={searchValue}
      onSearchChange={setSearchValue}
    >
      <GlassContainer ref={containerRef}>
        <MainSidebar open={navigationOpen} onClose={() => setNavigationOpen(false)} />
        <ContactsList
          contacts={contacts}
          selectedContactId={selectedContact.id}
          onSelectContact={selectContact}
          onMenuClick={() => setNavigationOpen(true)}
        />
        <ContactProfile contact={selectedContact} onBack={handleBack} />

        {}
        <Box
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            display: { xs: 'none', md: 'flex' }, 
            gap: 1,
            zIndex: 10,
          }}
        >
          <Button
            startIcon={<Pencil size={14} />}
            color="inherit"
            variant="text"
            sx={(theme) => ({
              color: 'text.secondary',
              textTransform: 'none',
              fontSize: 15,
              fontWeight: 500,
              px: 1.5,
              py: 0.5,
              borderRadius: 1.5,
              '&:hover': {
                backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)',
              },
            })}
          >
            Update
          </Button>
          <Button
            startIcon={<Trash2 size={14} />}
            color="inherit"
            variant="text"
            sx={(theme) => ({
              color: 'text.secondary',
              textTransform: 'none',
              fontSize: 15,
              fontWeight: 500,
              px: 1.5,
              py: 0.5,
              borderRadius: 1.5,
              '&:hover': {
                backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)',
              },
            })}
          >
            Delete
          </Button>
        </Box>
      </GlassContainer>
    </Layout>
  );
}
