export type ContactChannel = {
  label: string;
  value: string;
  kind: 'mobile' | 'phone' | 'email' | 'message' | 'address' | 'company' | 'notes';
};

export type Contact = {
  id: string;
  name: string;
  email: string;
  role: string;
  company: string;
  initials: string;
  avatarGradient: string;
  avatarUrl?: string;
  channels: ContactChannel[];
  favorite: boolean;
};
