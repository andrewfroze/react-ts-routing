import { Link } from '@tanstack/react-router';

import { type CharacterCatalogCardProps } from './types';
import CharacterCatalogCard from './CharacterCatalogCard';
import styles from './CharacterCatalogCard.module.css';

const CharacterCatalogCardLink = ({ character }: CharacterCatalogCardProps) => (
  <Link
    activeProps={{ className: styles.activeCatalogCardLink }}
    className={styles.catalogCardLink}
    to="/character/$id"
    params={{ id: String(character.id) }}
    search={(previous) => ({ ...previous, page: previous.page ?? 1, query: previous.query })}
  >
    <CharacterCatalogCard character={character} />
  </Link>
);

export default CharacterCatalogCardLink;
