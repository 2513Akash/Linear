import { Smartphone, Phone, Mail, MessageSquare, MapPin, Building, StickyNote, Clipboard, LucideIcon } from 'lucide-react';
import { Box, IconButton, Typography } from '@mui/material';
import { ContactChannel } from '../types/Contact';

const iconByKind: Record<ContactChannel['kind'], LucideIcon> = {
  mobile: Smartphone,
  phone: Phone,
  email: Mail,
  message: MessageSquare,
  address: MapPin,
  company: Building,
  notes: StickyNote,
};

type ContactDetailRowProps = {
  channel: ContactChannel;
  isFirst?: boolean;
};

export default function ContactDetailRow({ channel, isFirst = false }: ContactDetailRowProps) {
  const Icon = iconByKind[channel.kind] || StickyNote;

  const handleCopy = () => {
    navigator.clipboard.writeText(channel.value);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 2.5, 
        width: '100%',
      }}
    >
      {}
      <Box
        sx={(theme) => ({
          width: 36, 
          height: 36,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '50%',
          flexShrink: 0,
          mt: 2, 
          backgroundColor: theme.palette.mode === 'dark' ? 'hsla(206, 100%, 37%, 0.15)' : 'hsla(187, 30%, 54%, 0.15)',
          color: theme.palette.mode === 'dark' ? 'hsl(207, 100%, 87%)' : 'hsl(210, 57%, 26%)',
        })}
      >
        <Icon size={18} strokeWidth={1.5} />
      </Box>

      {}
      <Box
        sx={(theme) => ({
          display: 'flex',
          flex: 1,
          alignItems: 'flex-start',
          py: 2, 
          borderTop: isFirst
            ? 'none'
            : `1px solid ${theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.15)' : 'rgba(16, 103, 175, 0.12)'}`,
        })}
      >
        <Box sx={{ flex: 1, minWidth: 0, pr: 1 }}>
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              fontSize: '12px',
              color: 'text.disabled',
              mb: 0.2,
            }}
          >
            {channel.label}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: '15px',
              color: 'text.primary',
              fontWeight: 500,
              wordBreak: 'break-word',
              lineHeight: 1.4,
            }}
          >
            {channel.value}
          </Typography>
        </Box>

        {}
        <IconButton
          aria-label={`Copy ${channel.label}`}
          onClick={handleCopy}
          sx={(theme) => ({
            width: 36,
            height: 36,
            borderRadius: 1.5, 
            color: 'text.secondary',
            transition: 'all 0.15s ease-in-out',
            '&:hover': {
              backgroundColor: theme.palette.mode === 'dark' ? 'rgba(0, 145, 255, 0.15)' : 'rgba(102, 171, 181, 0.15)',
              color: 'text.primary',
            },
          })}
        >
          <Clipboard size={16} />
        </IconButton>
      </Box>
    </Box>
  );
}
