import { type CharacterCard } from '@/shared/api';
import { Link } from '@tanstack/react-router';
import CharacterInfo from './CharacterInfo/CharacterInfo';

import styles from './CharacterCatalogCard.module.css';

interface CharacterCatalogCardProps {
  character: CharacterCard;
}

const CharacterCatalogCard = ({ character }: CharacterCatalogCardProps) => (
  <Link
    to="/character/$id"
    params={{ id: String(character.id) }}
    search={(previous) => ({ ...previous, page: previous.page ?? 1, query: previous.query })}
  >
    <article className={styles.catalogCard}>
      <img src={character.image} alt={character.name} />
      <CharacterInfo character={character} />
    </article>
  </Link>
);

export default CharacterCatalogCard;
