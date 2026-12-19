import { CharacterCatalogCardLink } from '@/widgets/CharacterCatalogCard';
import { type CharacterCard } from '@/shared/api';

import styles from './charactersCatalog.module.css';

interface CharactersCatalogProps {
  characters: CharacterCard[];
}

const CharactersCatalog = ({ characters }: CharactersCatalogProps) => {
  return (
    <section className={styles.catalog} aria-label="Character catalog">
      {characters.map((character: CharacterCard) => (
        <CharacterCatalogCardLink key={character.id} character={character} />
      ))}
    </section>
  );
};

export default CharactersCatalog;
