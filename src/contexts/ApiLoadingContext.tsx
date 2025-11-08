import { createContext, useState, useCallback, type ReactNode } from 'react';

interface ApiLoadingContextType {
  loading: boolean;
  startLoading: () => void;
  stopLoading: () => void;
}

export const ApiLoadingContext = createContext<ApiLoadingContextType>({
  loading: false,
  startLoading: () => {},
  stopLoading: () => {},
});

export const ApiLoadingProvider = ({ children }: { children: ReactNode }) => {
  const [activeRequests, setActiveRequests] = useState(0);

  const startLoading = useCallback(() => {
    setActiveRequests((prev) => prev + 1);
  }, []);

  const stopLoading = useCallback(() => {
    setActiveRequests((prev) => Math.max(0, prev - 1));
  }, []);

  const loading = activeRequests > 0;

  return (
    <ApiLoadingContext.Provider value={{ loading, startLoading, stopLoading }}>
      {children}
    </ApiLoadingContext.Provider>
  );
};