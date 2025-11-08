import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import type { JSX } from 'react';

// Shows loading spinner while checking auth
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="text-xl text-gray-600">Loading...</div>
  </div>
);

// ProtectedRoute: Only authenticated users
// If NOT logged in → redirect to /auth/login
export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth();

  if (loading) return <LoadingSpinner />;
  
  return user ? children : <Navigate to="/auth/login" replace />;
};

// GuestRoute: Only non-authenticated users
// If ALREADY logged in → redirect to /
export const GuestRoute = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth();

  if (loading) return <LoadingSpinner />;
  
  return !user ? children : <Navigate to="/" replace />;
};