import { CharacterCatalogCard } from '../CharacterCatalogCard';
import avatar from '@/assets/avatar-rnm.png';

import styles from './AuthorCard.module.css';

const AuthorCard = () => {
  return (
    <div className={styles.authorCard}>
      <CharacterCatalogCard
        character={{
          id: 'author-1',
          name: 'Andrei Nikiporchyk',
          status: 'Alive',
          species: 'Human',
          type: 'Author',
          gender: 'Male',
          image: avatar,
          location: {
            id: 'location-1',
            name: 'Earth, Georgia, Batumi',
            type: 'City',
          },
          episode: [],
        }}
      />
    </div>
  );
};

export default AuthorCard;
