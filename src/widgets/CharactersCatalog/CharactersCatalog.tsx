import CharacterCatalogCard from '@/widgets/CharacterCatalogCard/CharacterCatalogCard';
import { type CharacterCard } from '@/shared/api';

import styles from './charactersCatalog.module.css';

interface CharactersCatalogProps {
  characters: CharacterCard[];
}

const CharactersCatalog = ({ characters }: CharactersCatalogProps) => {
  return (
    <section className={styles.catalog}>
      {characters.map((character: CharacterCard) => (
        <CharacterCatalogCard key={character.id} character={character} />
      ))}
    </section>
  );
};

export default CharactersCatalog;
