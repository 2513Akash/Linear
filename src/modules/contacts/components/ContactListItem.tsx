import { Avatar, Box, ListItemButton, Typography } from '@mui/material';
import { memo } from 'react';
import { Contact } from '../types/Contact';

type ContactListItemProps = {
  contact: Contact;
  selected: boolean;
  onSelect: (contactId: string) => void;
};

function ContactListItem({ contact, selected, onSelect }: ContactListItemProps) {
  return (
    <ListItemButton
      selected={selected}
      onClick={() => onSelect(contact.id)}
      sx={(theme) => ({
        minHeight: 52,
        borderRadius: '6px', 
        px: 1.5, 
        py: 1.25, 
        mb: '1px', 
        color: 'text.secondary',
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
      <Avatar
        src={contact.avatarUrl}
        sx={{
          width: 36, 
          height: 36,
          background: contact.avatarGradient,
          color: '#08152b',
          fontSize: 15,
          fontWeight: 600,
          mr: 1.5, 
          flexShrink: 0,
        }}
      >
        {contact.initials}
      </Avatar>
      <Box sx={{ minWidth: 0, flexGrow: 1 }}>
        <Typography
          variant="body2"
          noWrap
          sx={{
            color: 'text.primary', 
            fontSize: '15px',
            fontWeight: 500,
            lineHeight: 1.2,
            mb: 0.25, 
          }}
        >
          {contact.name}
        </Typography>
        <Typography
          variant="caption"
          noWrap
          sx={{
            color: 'text.disabled', 
            fontSize: '12px',
            display: 'block',
            lineHeight: 1.1,
          }}
        >
          {contact.email}
        </Typography>
      </Box>
    </ListItemButton>
  );
}

export default memo(ContactListItem);
