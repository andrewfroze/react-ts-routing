import { useTheme } from '@/features/theme/ThemeContext';
import styles from './Header.module.css';

const Header = () => {
  const { theme, setTheme } = useTheme();

  return (
    <header className={styles.header}>
      <h1>Rick & Morty</h1>
      <label className={styles.themeControl} aria-label="Dark theme">
        <input
          className={styles.themeSwitch}
          type="checkbox"
          role="switch"
          aria-label="Dark theme"
          checked={theme === 'dark'}
          aria-checked={theme === 'dark'}
          onChange={() =>
            setTheme((previousTheme) => (previousTheme === 'dark' ? 'light' : 'dark'))
          }
        />
      </label>
    </header>
  );
};

export default Header;
