import ThemeToggle from '@/shared/ui/ThemeToggle';
import styles from './Header.module.css';
import { Link } from '@tanstack/react-router';

const Header = () => {
  return (
    <header className={styles.header}>
      <Link className={styles.headerTitle} to="/$">
        <h1>Rick & Morty</h1>
      </Link>
      <div className={styles.controls}>
        <Link to="/about">
          <h2>About</h2>
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
