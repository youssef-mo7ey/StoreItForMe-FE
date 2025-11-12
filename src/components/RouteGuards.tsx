import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import type { JSX } from 'react';
import { GlobalLoadingIndicator } from './GlobalLoadingIndicator';

// ProtectedRoute: Only authenticated users
export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user, isAuthLoading } = useAuth();

  if (isAuthLoading) return <GlobalLoadingIndicator />;
  
  return user ? children : <Navigate to="/auth/login" replace />;
};

// GuestRoute: Only non-authenticated users
export const GuestRoute = ({ children }: { children: JSX.Element }) => {
  const { user, isAuthLoading } = useAuth();

  if (isAuthLoading) return <GlobalLoadingIndicator />;
  
  return !user ? children : <Navigate to="/" replace />;
};