import { Await, CatchBoundary } from '@tanstack/react-router';
import CharactersCatalog from '@/widgets/CharactersCatalog/CharactersCatalog';
import CharactersPagination from '@/widgets/CharactersPagination/CharactersPagination';
import CharactersSearch from '@/widgets/CharactersSearch/CharactersSearch';
import { Route } from '@/routes/_catalog';
import Loader from '@/shared/ui/Loader';

import styles from './CharactersPage.module.css';
import CatalogError from '@/widgets/CatalogError/CatalogError';

const CharactersPage = () => {
  const { characters } = Route.useLoaderData();
  const { page, query } = Route.useSearch();

  return (
    <section className={styles.page}>
      <CharactersSearch />
      <CatchBoundary
        getResetKey={() => characters}
        errorComponent={CatalogError}
        onCatch={(error) => console.error('Failed to load catalog:', error)}
      >
        <Await
          key={JSON.stringify([page, query])}
          promise={characters}
          fallback={
            <div className={styles.charactersContainer}>
              <Loader message="Loading catalog..." />
            </div>
          }
        >
          {(data) => (
            <>
              <div className={styles.charactersContainer}>
                {data.results.length > 0 ? (
                  <CharactersCatalog characters={data.results} />
                ) : (
                  <h2 className={styles.emptySearch}>No characters found.</h2>
                )}
              </div>
              {data.info.pages !== null && data.info.pages > 0 && (
                <CharactersPagination page={page} pages={data.info.pages} />
              )}
            </>
          )}
        </Await>
      </CatchBoundary>
    </section>
  );
};

export default CharactersPage;
