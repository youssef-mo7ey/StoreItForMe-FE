import { ProgressSpinner } from 'primereact/progressspinner';
import { useApiLoading } from '../hooks/useApiLoading';

export const GlobalLoadingIndicator = () => {
  const { loading } = useApiLoading();

  if (!loading) return null;

  return (
    <div className="fixed top-0  left-0 right-0 z-50">
      <div className="h-screen bg-white opacity-75 flex items-center justify-center">
        <ProgressSpinner style={{width: '50px', height: '50px'}} strokeWidth="8" fill="var(--surface-ground)" animationDuration=".5s" />

      </div>
    </div>
  );
};