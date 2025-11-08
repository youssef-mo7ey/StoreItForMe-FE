import { useContext } from 'react';
import { ApiLoadingContext } from '../contexts/ApiLoadingContext';

export const useApiLoading = () => {
  const context = useContext(ApiLoadingContext);
  if (!context) {
    throw new Error('useApiLoading must be used within ApiLoadingProvider');
  }
  return context;
};
