import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import CharactersPage from '@/pages/CharactersPage';
import charactersApi from '@/shared/api/charactersApi';
import { z } from 'zod';

import styles from './_catalog.module.css';

function CatalogLayout() {
  return (
    <div className={styles.layout}>
      <CharactersPage />
      <Outlet />
    </div>
  );
}

const searchSchema = z.object({
  page: z.number().int().min(1).optional(),
  query: z.string().optional(),
});

export const Route = createFileRoute('/_catalog')({
  component: CatalogLayout,
  errorComponent: () => <h2 role="alert">Invalid catalog URL.</h2>,
  validateSearch: searchSchema,
  beforeLoad: ({ location }) => {
    const search = new URLSearchParams(location.searchStr);
    if (!search.has('page')) {
      search.set('page', '1');
      const hash = location.hash ? `#${location.hash}` : '';
      throw redirect({ href: `${location.pathname}?${search.toString()}${hash}`, replace: true });
    }
    if (!search.has('query')) {
      search.set('query', '');
      const hash = location.hash ? `#${location.hash}` : '';
      throw redirect({ href: `${location.pathname}?${search.toString()}${hash}`, replace: true });
    }
  },
  loaderDeps: ({ search }) => ({ page: search.page ?? 1, query: search.query ?? '' }),
  loader: ({ abortController, deps }) => ({
    characters: charactersApi
      .getCharacters(deps.page, deps.query, abortController.signal)
      .then((data) => {
        if (
          data.results.length > 0 &&
          (data.info.pages === null || !Number.isInteger(data.info.pages) || data.info.pages < 1)
        ) {
          throw new Error('Catalog pagination information is unavailable.');
        }
        if (
          (data.info.pages !== null && data.info.pages > 0 && deps.page > data.info.pages) ||
          (deps.page > 1 && data.results.length === 0)
        ) {
          throw new Error(`Page ${deps.page} is not available.`);
        }
        return data;
      }),
  }),
});
