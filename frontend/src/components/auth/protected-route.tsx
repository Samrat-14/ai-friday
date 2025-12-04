import { Navigate, Outlet } from 'react-router';

import Loading from '@/components/common/loading';
import AppLayout from '@/components/layout/app-layout';
import { useAuth } from '@/contexts/auth-context';

const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <>
        <Loading />
      </>
    );
  }

  return isAuthenticated ? (
    <AppLayout>
      <Outlet />
    </AppLayout>
  ) : (
    <Navigate to="/auth/login" replace />
  );
};

export default ProtectedRoute;
