import { ReactElement } from 'react';
import { Contact, Heart, Clock, Layers, Trash2, FolderClosed, Import, Upload, Printer } from 'lucide-react';

export type MainSidebarItem = {
  label: string;
  icon: ReactElement;
  color?: string;
  selected?: boolean;
};

export type MainSidebarSection = {
  title: string;
  items: MainSidebarItem[];
};

export const sections: MainSidebarSection[] = [
  {
    title: 'My Contacts',
    items: [
      { label: 'All Contacts', icon: <Contact size={16} />, selected: true },
      { label: 'Favorites', icon: <Heart size={16} /> },
      { label: 'Frequently Contacted', icon: <Clock size={16} /> },
      { label: 'Duplicates', icon: <Layers size={16} /> },
      { label: 'Deleted Contacts', icon: <Trash2 size={16} /> },
    ],
  },
  {
    title: 'Groups',
    items: [
      { label: 'Most Important', icon: <FolderClosed size={16} />, color: '#10b981' },
      { label: 'Work', icon: <FolderClosed size={16} />, color: '#f59e0b' },
      { label: 'Family', icon: <FolderClosed size={16} />, color: '#3b82f6' },
      { label: 'Projects', icon: <FolderClosed size={16} />, color: '#ef4444' },
      { label: 'Recent Leads', icon: <FolderClosed size={16} />, color: '#d946ef' },
    ],
  },
  {
    title: 'Actions',
    items: [
      { label: 'Import', icon: <Import size={16} /> },
      { label: 'Export', icon: <Upload size={16} /> },
      { label: 'Print', icon: <Printer size={16} /> },
    ],
  },
];
