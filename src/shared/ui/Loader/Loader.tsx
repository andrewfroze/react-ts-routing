import styles from './Loader.module.css';

const Loader = ({ message }: { message: string }) => (
  <output className={styles.loading}>
    <span className={styles.spinner} aria-hidden="true" />
    {message}
  </output>
);

export default Loader;
