import { type CharacterCatalogCardProps } from './types';
import CharacterInfo from './CharacterInfo/CharacterInfo';

import styles from './CharacterCatalogCard.module.css';

const CharacterCatalogCard = ({ character }: CharacterCatalogCardProps) => (
  <article className={styles.catalogCard} aria-label={`Character card for ${character.name}`}>
    <img src={character.image} alt={character.name} />
    <CharacterInfo character={character} />
  </article>
);

export default CharacterCatalogCard;
