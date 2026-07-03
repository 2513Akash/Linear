import { ArrowDownAZ, AlignJustify } from 'lucide-react';
import { Box, IconButton, List, Paper, Stack, Typography } from '@mui/material';
import ContactListItem from './ContactListItem';
import { Contact } from '../types/Contact';

type ContactsListProps = {
  contacts: Contact[];
  selectedContactId: string;
  onSelectContact: (contactId: string) => void;
  onMenuClick?: () => void;
};

export default function ContactsList({ contacts, selectedContactId, onSelectContact, onMenuClick }: ContactsListProps) {
  return (
    <Paper
      component="section"
      elevation={0}
      sx={(theme) => ({
        flex: { xs: '0 0 100%', md: '0 0 340px', xl: '0 0 420px', '2xl': '0 0 500px' },
        width: { xs: '100%', md: 340, xl: 420, '2xl': 500 },
        height: '100%',
        backgroundColor: {
          xs: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.10)' : 'rgba(255, 255, 255, 0.62)',
          lg: 'transparent',
        },
        backdropFilter: { xs: 'blur(22px)', lg: 'none' },
        border: 'none',
        borderRadius: { xs: 1.5, lg: 0 },
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      })}
    >
      <Stack direction="row" alignItems="center" spacing={1} sx={{ minHeight: 44, height: 44, px: 1.5 }}>
        {onMenuClick && (
          <IconButton
            aria-label="Open categories navigation"
            onClick={onMenuClick}
            sx={(theme) => ({
              display: { xs: 'inline-flex', md: 'none' },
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
            <AlignJustify size={18} />
          </IconButton>
        )}
        <Typography variant="subtitle1" sx={{ fontSize: '14.5px', fontWeight: 600, color: 'text.primary', flexGrow: 1 }}>
          All Contacts
        </Typography>
        <IconButton aria-label="Sort contacts" size="small" sx={{ width: 36, height: 36, borderRadius: 1.5 }}>
          <ArrowDownAZ size={16} />
        </IconButton>
      </Stack>
      <Box className="scrollable-container" sx={{ flexGrow: 1, overflowY: 'auto', px: 1.25, pb: 1 }}>
        <List disablePadding>
          {contacts.map((contact) => (
            <ContactListItem key={contact.id} contact={contact} selected={contact.id === selectedContactId} onSelect={onSelectContact} />
          ))}
        </List>
      </Box>
    </Paper>
  );
}
