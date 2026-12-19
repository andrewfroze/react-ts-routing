import { useTheme } from '@/features/theme/ThemeContext';
import styles from './ThemeToggle.module.css';

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  return (
    <label className={styles.themeControl} aria-label="Dark theme">
      <input
        title="Switch theme"
        className={styles.themeSwitch}
        type="checkbox"
        role="switch"
        aria-label="Dark theme"
        checked={theme === 'dark'}
        aria-checked={theme === 'dark'}
        onChange={() => setTheme((previousTheme) => (previousTheme === 'dark' ? 'light' : 'dark'))}
      />
    </label>
  );
};

export default ThemeToggle;
