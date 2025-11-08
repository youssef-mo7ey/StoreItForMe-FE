import { useApiLoading } from '../hooks/useApiLoading';

export const GlobalLoadingIndicator = () => {
  const { loading } = useApiLoading();

  if (!loading) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className="h-1 bg-blue-600">
        <div className="h-full bg-blue-400 animate-pulse"></div>
      </div>
    </div>
  );
};