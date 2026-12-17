import { useState } from 'react';
import { useRouter } from '@tanstack/react-router';
import { Route } from '@/routes/_catalog';

import styles from './CatalogError.module.css';

const CatalogError = ({ error }: { error: unknown }) => {
  const router = useRouter();
  const [retrying, setRetrying] = useState(false);

  const retry = async () => {
    setRetrying(true);
    try {
      await router.invalidate({ filter: (match) => match.routeId === Route.id });
    } catch (retryError) {
      console.error('Failed to retry catalog:', retryError);
    } finally {
      setRetrying(false);
    }
  };

  return (
    <div className={styles.error}>
      <h2 role="alert">
        Failed to load catalog: {error instanceof Error ? error.message : 'Unknown error.'}
      </h2>
      <button type="button" onClick={() => void retry()} disabled={retrying}>
        Retry
      </button>
    </div>
  );
};

export default CatalogError;
