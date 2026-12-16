import { useEffect, useState } from 'react';
import charactersApi from '@/shared/api/charactersApi';
import type { Character } from '@/shared/api/models';
import EpisodesSection from './EpisodesSection/EpisodesSection';
import LocationSection from './LocationSection/LocationSection';

import styles from './CharacterDetailsContent.module.css';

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
        if (!controller.signal.aborted) setState({ status: 'loaded', character });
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
    return (
      <output className={styles.loading}>
        <span className={styles.spinner} aria-hidden="true" />
        Loading character...
      </output>
    );
  }
  if (state.status === 'error') {
    return <p role="alert">Failed to load character details.</p>;
  }

  const { character } = state;
  return (
    <>
      <h2>{character.name}</h2>
      <img src={character.image} alt={character.name} />
      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
      {character.type && <p>Type: {character.type}</p>}
      <p>Gender: {character.gender}</p>
      <LocationSection title="Origin" value={character.origin} />
      <LocationSection title="Last known location" value={character.location} />
      <EpisodesSection episodes={character.episode} />
    </>
  );
};

export default CharacterDetailsContent;
