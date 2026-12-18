import { useEffect, useState } from 'react';
import charactersApi from '@/shared/api/charactersApi';
import type { Character } from '@/shared/api/models';
import CharacterStatus from '@/shared/ui/CharacterStatus/CharacterStatus';
import Loader from '@/shared/ui/Loader';
import EpisodesSection from './EpisodesSection/EpisodesSection';
import LocationSection from './LocationSection/LocationSection';

import styles from './CharactersDetailsContent.module.css';

type CharacterState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'loaded'; character: Character };

const CharacterDetailsContent = ({ id }: { id: string }) => {
  const [state, setState] = useState<CharacterState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    charactersApi.getCharacterById(id, controller.signal).then(
      (character) => {
        if (!controller.signal.aborted) {
          setState({ status: 'loaded', character });
        }
      },
      (error: unknown) => {
        if (controller.signal.aborted) return;
        console.error('Failed to load character details:', error);
        setState({ status: 'error' });
      },
    );
    return () => controller.abort();
  }, [id]);

  if (state.status === 'loading') {
    return <Loader message="Loading character..." />;
  }
  if (state.status === 'error') {
    return <h2 role="alert">Failed to load character details.</h2>;
  }

  const { character } = state;
  return (
    <section
      className={styles.characterDetailsContent}
      aria-label={`Character details for ${character.name}`}
    >
      <h2>{character.name}</h2>
      <img src={character.image} alt={character.name} />
      <section className={styles.characterGeneralInfo}>
        <CharacterStatus
          species={character.species}
          status={character.status}
          gender={character.gender}
          className={styles.characterStatus}
        />
        {character.type && <p>Type: {character.type}</p>}
      </section>
      <LocationSection title="Origin" value={character.origin} />
      <LocationSection title="Last known location" value={character.location} />
      <EpisodesSection episodes={character.episode} />
    </section>
  );
};

export default CharacterDetailsContent;
