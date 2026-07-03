import React from 'react';
import {
  ShoppingBag,
  Contact,
  Earth,
  KanbanSquare,
  AtSign,
  CircleUserRound,
  FolderClosed,
  SquareUser,
  Mail,
  MessageCircle,
  CheckCircle,
  Calendar,
  PanelTop,
  Type,
  FileText,
  Component,
  PieChart,
} from 'lucide-react';

export type RailItem = {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  expandable?: boolean;
  href?: string;
  subItems?: { label: string; href: string }[];
};

export type RailSection = {
  title: string;
  items: RailItem[];
};

export const sections: RailSection[] = [
  {
    title: 'Dashboards',
    items: [
      { label: 'E-Commerce', icon: <ShoppingBag size={18} />, href: '/' },
      { label: 'CRM', icon: <Contact size={18} />, href: '/crm' },
      { label: 'Analytics', icon: <Earth size={18} />, href: '/analytics' },
      { label: 'Project Management', icon: <KanbanSquare size={18} />, href: '/project-management' },
      { label: 'Email Marketing', icon: <AtSign size={18} />, href: '/email-marketing' },
    ],
  },
  {
    title: 'Application Views',
    items: [
      {
        label: 'User',
        icon: <CircleUserRound size={18} />,
        expandable: true,
        subItems: [
          { label: 'Profile', href: '/user/profile' },
          { label: 'Timeline', href: '/user/timeline' },
          { label: 'Connection', href: '/user/connections' },
        ],
      },
      { label: 'File Manager', icon: <FolderClosed size={18} />, href: '/file-manager' },
      { label: 'Contacts', icon: <SquareUser size={18} />, href: '/contacts', active: true },
      { label: 'Mail', icon: <Mail size={18} />, href: '/mail' },
      { label: 'Messages', icon: <MessageCircle size={18} />, href: '/messages' },
      { label: 'Todo Lists', icon: <CheckCircle size={18} />, href: '/todo' },
      { label: 'Calendar', icon: <Calendar size={18} />, href: '/calendar' },
    ],
  },
  {
    title: 'Miscellaneous',
    items: [
      {
        label: 'Sample Pages',
        icon: <PanelTop size={18} />,
        expandable: true,
        subItems: [
          { label: 'Invoice', href: '/sample-pages/invoice' },
          { label: 'Pricing Table', href: '/sample-pages/pricing-table' },
          { label: 'Search Results', href: '/sample-pages/search-results' },
          { label: 'FAQ', href: '/sample-pages/faq' },
          { label: 'Teams', href: '/sample-pages/teams' },
          { label: 'Login', href: '/sample-pages/login' },
          { label: 'Register', href: '/sample-pages/register' },
          { label: 'Forgot Password', href: '/sample-pages/forgot-password' },
          { label: 'Coming Soon', href: '/sample-pages/coming-soon' },
          { label: 'Error', href: '/sample-pages/error' },
        ],
      },
      {
        label: 'Content',
        icon: <Type size={18} />,
        expandable: true,
        subItems: [
          { label: 'Typography', href: '/content/typography' },
          { label: 'Icons', href: '/content/icons' },
          { label: 'Tables', href: '/content/tables' },
        ],
      },
      { label: 'Forms', icon: <FileText size={18} />, href: '/forms' },
      { label: 'Components', icon: <Component size={18} />, href: 'https://ui.shadcn.com/docs/components/accordion' },
      { label: 'Charts', icon: <PieChart size={18} />, href: '/charts' },
    ],
  },
];
