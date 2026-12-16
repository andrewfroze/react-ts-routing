import { useEffect, useRef, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Route } from '@/routes/_catalog';

import styles from './CharactersSearch.module.css';

const SEARCH_DELAY_MS = 300;

const CharactersSearch = () => {
  const { query } = Route.useSearch();
  const navigate = useNavigate();
  const [value, setValue] = useState(query ?? '');
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const submittedQuery = useRef<string | null>(null);
  const currentQuery = useRef(query ?? '');

  useEffect(() => {
    const urlQuery = query ?? '';
    currentQuery.current = urlQuery;
    if (submittedQuery.current === urlQuery) {
      submittedQuery.current = null;
      return;
    }
    submittedQuery.current = null;
    clearTimeout(timeout.current ?? undefined);
    setValue(urlQuery);
  }, [query]);

  useEffect(() => () => clearTimeout(timeout.current ?? undefined), []);

  return (
    <label className={styles.search}>
      <span>Search characters</span>
      <input
        type="search"
        value={value}
        onChange={(event) => {
          const nextValue = event.currentTarget.value;
          setValue(nextValue);
          clearTimeout(timeout.current ?? undefined);
          timeout.current = setTimeout(() => {
            if (nextValue === currentQuery.current && submittedQuery.current === null) return;
            submittedQuery.current = nextValue;
            void navigate({
              to: '.',
              search: (previous) => ({
                ...previous,
                page: 1,
                query: nextValue === '' ? undefined : nextValue,
              }),
              replace: true,
            });
          }, SEARCH_DELAY_MS);
        }}
      />
    </label>
  );
};

export default CharactersSearch;
