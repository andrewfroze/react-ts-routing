import CharactersCatalog from '@/widgets/CharactersCatalog/CharactersCatalog';
import { Route } from '@/routes/_catalog';

import styles from './CharactersPage.module.css';

const CharactersPage = () => {
  const characters = Route.useLoaderData();

  return (
    <section className={styles.page}>
      <div className={styles.charactersContainer}>
        <CharactersCatalog characters={characters.results} />
      </div>
    </section>
  );
};

export default CharactersPage;
