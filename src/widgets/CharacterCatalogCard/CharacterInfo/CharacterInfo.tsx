import type { CharacterCard } from '@/shared/api';

import styles from './CharacterInfo.module.css';

const CharacterInfo = ({ character }: { character: CharacterCard }) => {
  const statusClass =
    character.status === 'Alive'
      ? styles.alive
      : character.status === 'Dead'
        ? styles.dead
        : styles.unknown;
  const firstEpisode = character.episode[0];

  return (
    <div className={styles.characterInfo}>
      <h3>{character.name}</h3>
      <p className={styles.status}>
        <span className={`${styles.statusIndicator} ${statusClass}`} aria-hidden="true" />
        {character.species} - {character.status}
      </p>
      {character.type && <p>Type: {character.type}</p>}
      <div>
        <p className={styles.label}>Last known location:</p>
        <p>{character.location?.name || 'Unknown'}</p>
      </div>
      {firstEpisode && (
        <div>
          <p className={styles.label}>First seen in:</p>
          <p>{firstEpisode.name}</p>
        </div>
      )}
    </div>
  );
};

export default CharacterInfo;
