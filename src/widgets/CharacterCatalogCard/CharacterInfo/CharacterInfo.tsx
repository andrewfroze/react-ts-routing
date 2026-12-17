import type { CharacterCard } from '@/shared/api';
import CharacterStatus from '@/shared/ui/CharacterStatus/CharacterStatus';

import styles from './CharacterInfo.module.css';

const CharacterInfo = ({ character }: { character: CharacterCard }) => {
  const firstEpisode = character.episode[0];

  return (
    <div className={styles.characterInfo}>
      <h3 aria-label="character name">{character.name}</h3>
      <section className={styles.characterGeneralInfo}>
        <CharacterStatus
          species={character.species}
          status={character.status}
          gender={character.gender}
        />
      </section>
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
