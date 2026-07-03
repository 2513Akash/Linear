import { Avatar, Box, IconButton, Paper, Typography } from '@mui/material';
import { ChevronLeft } from 'lucide-react';
import ContactDetailRow from './ContactDetailRow';
import { Contact } from '../types/Contact';

type ContactProfileProps = {
  contact: Contact;
  onBack?: () => void;
};

export default function ContactProfile({ contact, onBack }: ContactProfileProps) {
  return (
    <Box
      component="section"
      sx={{
        flex: { xs: '0 0 100%', md: '1 1 auto' },
        minWidth: { xs: '100%', md: 0 },
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        pt: { xs: 7, md: 8.5 }, 
        pb: { xs: 1.5, md: 3 },
        px: { xs: 1.5, md: 3 },
        position: 'relative',
      }}
    >
      {onBack && (
        <IconButton
          aria-label="Go back to contacts list"
          onClick={onBack}
          sx={(theme) => ({
            display: { xs: 'inline-flex', md: 'none' },
            position: 'absolute',
            top: 16,
            left: 16,
            width: 36,
            height: 36,
            borderRadius: 1.5,
            color: 'text.primary',
            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
            transition: 'all 0.3s ease-in-out',
            '&:hover': {
              backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.06)',
            },
          })}
        >
          <ChevronLeft size={20} />
        </IconButton>
      )}
      <Box
        sx={{
          flexGrow: 1,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          overflow: 'hidden',
        }}
      >
        <Paper
          elevation={0}
          sx={(theme) => ({
            width: '100%',
            maxWidth: 576, 
            height: 'auto',
            maxHeight: '100%',
            display: 'flex',
            flexDirection: 'column',
            p: 1, 
            backgroundColor: theme.palette.background.paper,
            backdropFilter: 'blur(22px)',
            border: 'none',
            borderRadius: '12px', 
            overflow: 'hidden',
          })}
        >
          {}
          <Box
            sx={(theme) => ({
              borderRadius: '6px', 
              backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.05)' : 'rgba(102, 171, 181, 0.10)',
              p: 2.5, 
              textAlign: 'center',
              mb: 1.5,
            })}
          >
            <Avatar
              src={contact.avatarUrl}
              sx={{
                width: 128, 
                height: 128,
                mx: 'auto',
                mb: 1.5, 
                background: contact.avatarGradient,
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
              }}
            >
              {contact.initials}
            </Avatar>
            <Typography
              variant="h6"
              sx={{
                fontSize: 16,
                fontWeight: 600,
                color: 'text.primary',
                mb: 0.5, 
              }}
            >
              {contact.name}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontSize: 15,
                color: 'text.secondary',
              }}
            >
              {contact.role}
            </Typography>
          </Box>

          {}
          <Box
            className="scrollable-container"
            sx={{
              flexGrow: 1,
              overflowY: 'auto',
              p: 1.5, 
            }}
          >
            {contact.channels
              .filter((channel) => channel.kind !== 'company')
              .map((channel, idx) => (
                <ContactDetailRow
                  key={`${contact.id}-${channel.kind}`}
                  channel={channel}
                  isFirst={idx === 0}
                />
              ))}
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
