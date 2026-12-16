import type { LocationDetails } from '@/shared/api/models';

import styles from './LocationSection.module.css';

const LocationSection = ({ title, value }: { title: string; value: LocationDetails | null }) => (
  <section className={styles.section} aria-label={title}>
    <h3>{title}</h3>
    {value ? (
      <>
        <p>Name: {value.name || 'Unknown'}</p>
        {value.type && <p>Type: {value.type}</p>}
        <p>Dimension: {value.dimension || 'Not specified'}</p>
      </>
    ) : (
      <p>Location information unavailable.</p>
    )}
  </section>
);

export default LocationSection;
