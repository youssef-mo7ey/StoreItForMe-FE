import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import type { JSX } from 'react';

const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="text-xl text-gray-600">Loading...</div>
  </div>
);

// ProtectedRoute: Only authenticated users
export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user, isAuthLoading } = useAuth();

  if (isAuthLoading) return <LoadingSpinner />;
  
  return user ? children : <Navigate to="/auth/login" replace />;
};

// GuestRoute: Only non-authenticated users
export const GuestRoute = ({ children }: { children: JSX.Element }) => {
  const { user, isAuthLoading } = useAuth();

  if (isAuthLoading) return <LoadingSpinner />;
  
  return !user ? children : <Navigate to="/" replace />;
};