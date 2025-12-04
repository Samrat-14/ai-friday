import { BrowserRouter, Navigate, Route, Routes } from 'react-router';

import LoginPage from '@/pages/auth/login-page';
import SignupPage from '@/pages/auth/signup-page';
import LandingPage from '@/pages/landing/landing-page';
import NotFoundPage from '@/pages/not-found-page';
import TestPage from '@/pages/test-page';

import Loading from '@/components/common/loading';
import ProtectedRoute from '@/components/auth/protected-route';
import { useAuth } from '@/contexts/auth-context';

function App() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <Loading />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to="/test" replace />
            ) : (
              <Navigate to="/auth/login" replace />
            )
          }
        />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/signup" element={<SignupPage />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/test" element={<TestPage />} />
          <Route path="/landing" element={<LandingPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
