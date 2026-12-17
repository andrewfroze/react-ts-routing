import { useEffect, useRef, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import useDebounced from '@/features/hooks/useDebounced';
import { Route } from '@/routes/_catalog';

import styles from './CharactersSearch.module.css';

const SEARCH_DELAY_MS = 300;

const CharactersSearch = () => {
  const { query } = Route.useSearch();
  const navigate = useNavigate();
  const [value, setValue] = useState(query ?? '');
  const submittedQuery = useRef<string | null>(null);
  const currentQuery = useRef(query ?? '');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { run: scheduleSearch, cancel: cancelSearch } = useDebounced((nextValue: string) => {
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
  useEffect(() => {
    const urlQuery = query ?? '';
    currentQuery.current = urlQuery;
    if (submittedQuery.current === urlQuery) {
      submittedQuery.current = null;
      return;
    }
    submittedQuery.current = null;
    cancelSearch();
    setValue(urlQuery);
  }, [query, cancelSearch]);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  return (
    <label className={styles.search}>
      <input
        ref={inputRef}
        placeholder="Start typing..."
        type="search"
        aria-label="Search characters"
        value={value}
        onChange={(event) => {
          setValue(event.currentTarget.value);
          scheduleSearch(event.currentTarget.value);
        }}
      />
    </label>
  );
};

export default CharactersSearch;
