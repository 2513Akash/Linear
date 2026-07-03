import { Navigate, Route, Routes } from 'react-router-dom';
import ContactsRoutes from '../modules/contacts/routes/ContactsRoutes';
import PlaceholderPage from '../components/PlaceholderPage/PlaceholderPage';

const placeholderPaths = [
  '/crm',
  '/analytics',
  '/project-management',
  '/email-marketing',
  '/user/profile',
  '/user/timeline',
  '/user/connections',
  '/file-manager',
  '/mail',
  '/messages',
  '/todo',
  '/calendar',
  '/sample-pages/invoice',
  '/sample-pages/pricing-table',
  '/sample-pages/search-results',
  '/sample-pages/faq',
  '/sample-pages/teams',
  '/sample-pages/login',
  '/sample-pages/register',
  '/sample-pages/forgot-password',
  '/sample-pages/coming-soon',
  '/sample-pages/error',
  '/content/typography',
  '/content/icons',
  '/content/tables',
  '/forms',
  '/charts',
];

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/contacts?contact=1" replace />} />
      {ContactsRoutes()}
      {placeholderPaths.map((path) => (
        <Route key={path} path={path} element={<PlaceholderPage />} />
      ))}
      <Route path="*" element={<Navigate to="/contacts?contact=1" replace />} />
    </Routes>
  );
}
