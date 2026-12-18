import { useNavigate } from '@tanstack/react-router';
import styles from './NotFound.module.css';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.notFound}>
      <div>
        <h2>404</h2>
        <h3>Page Not Found</h3>
      </div>
      <button
        onClick={() => navigate({ to: '/', search: { page: 1, query: '' }, replace: true })}
        className={styles.link}
      >
        Home
      </button>
    </div>
  );
};

export default NotFound;
