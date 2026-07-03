import { lazy, Suspense } from 'react';
import { Route } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';

const ContactsPage = lazy(() => import('../pages/ContactsPage'));

export default function ContactsRoutes() {
  return (
    <Route
      path="/contacts"
      element={
        <Suspense
          fallback={
            <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
              <CircularProgress />
            </Box>
          }
        >
          <ContactsPage />
        </Suspense>
      }
    />
  );
}
