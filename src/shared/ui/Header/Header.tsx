import ThemeToggle from '@/shared/ui/ThemeToggle';
import styles from './Header.module.css';
import { Link } from '@tanstack/react-router';

const Header = () => {
  return (
    <header className={styles.header}>
      <Link to="/about" activeProps={{ className: styles.activeAbout }}>
        <h2>About</h2>
      </Link>
      <Link className={styles.headerTitle} to="/$" activeProps={{ className: styles.activeTitle }}>
        <h1>Rick & Morty</h1>
      </Link>
      <div className={styles.controls}>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
