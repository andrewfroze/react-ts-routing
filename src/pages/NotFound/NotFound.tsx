import { Link } from '@tanstack/react-router';
import styles from './NotFound.module.css';

const NotFound = () => {
  return (
    <div className={styles.notFound}>
      <div>
        <h2>404</h2>
        <h3>Page Not Found</h3>
      </div>
      <Link to="/" search={{ page: 1, query: '' }} className={styles.link}>
        Home
      </Link>
    </div>
  );
};

export default NotFound;
