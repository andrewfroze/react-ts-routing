import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import CharactersPage from '@/pages/CharactersPage';
import charactersApi from '@/shared/api/charactersApi';
import styles from './_catalog.module.css';

function CatalogLayout() {
  return (
    <div className={styles.layout}>
      <CharactersPage />
      <Outlet />
    </div>
  );
}

function validateCatalogSearch(search: Record<string, unknown>) {
  const rawPage = search.page;
  const page =
    rawPage === undefined
      ? 1
      : typeof rawPage === 'number' || (typeof rawPage === 'string' && /^\d+$/u.test(rawPage))
        ? Number(rawPage)
        : NaN;
  if (!Number.isInteger(page) || page < 1 || page > 2 ** 31 - 1) {
    throw new Error('Page must be a positive whole number.');
  }

  const rawQuery = search.query;
  if (
    rawQuery !== undefined &&
    rawQuery !== null &&
    typeof rawQuery !== 'string' &&
    typeof rawQuery !== 'number' &&
    typeof rawQuery !== 'boolean'
  ) {
    throw new Error('Search query must be text.');
  }
  return { page, query: rawQuery === undefined ? undefined : String(rawQuery) };
}

export const Route = createFileRoute('/_catalog')({
  component: CatalogLayout,
  errorComponent: ({ error }) => (
    <h2 role="alert">{error instanceof Error ? error.message : 'Invalid catalog URL.'}</h2>
  ),
  validateSearch: validateCatalogSearch,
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
  loaderDeps: ({ search }) => ({ page: search.page, query: search.query ?? '' }),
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
