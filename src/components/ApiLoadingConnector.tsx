import { useEffect } from 'react';
import { useApiLoading } from '../hooks/useApiLoading';
import { setLoadingHandlers } from '../api/axiosInstance';

export const ApiLoadingConnector = () => {
  const { startLoading, stopLoading } = useApiLoading();

  useEffect(() => {
    setLoadingHandlers({ startLoading, stopLoading });

    return () => {
      setLoadingHandlers({ 
        startLoading: () => {}, 
        stopLoading: () => {} 
      });
    };
  }, [startLoading, stopLoading]);

  return null;
};