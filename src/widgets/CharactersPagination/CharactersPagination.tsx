import { useNavigate } from '@tanstack/react-router';

import styles from './CharactersPagination.module.css';

const WINDOW_SIZE = 3;

const goToPage = (nextPage: number, navigate: ReturnType<typeof useNavigate>) => {
  void navigate({
    to: '.',
    search: (previous) => ({ ...previous, page: nextPage, query: previous.query }),
  });
};

const CharactersPagination = ({ page, pages }: { page?: number; pages: number }) => {
  return <>{page !== undefined && <CharactersPaginationPanel page={page} pages={pages} />}</>;
};

const CharactersPaginationPanel = ({ page, pages }: { page: number; pages: number }) => {
  const navigate = useNavigate();
  const size = Math.min(WINDOW_SIZE, pages);
  const start = Math.max(1, Math.min(page - Math.floor(size / 2), pages - size + 1));
  const end = start + size - 1;
  const items: (number | 'start-gap' | 'end-gap')[] = [];
  if (start > 1) items.push(1);
  if (start > 2) items.push('start-gap');
  for (let number = start; number <= end; number += 1) items.push(number);
  if (end < pages - 1) items.push('end-gap');
  if (end < pages) items.push(pages);
  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <button
        type="button"
        disabled={page === 1}
        aria-label="Previous page"
        onClick={() => goToPage(page - 1, navigate)}
      >
        ❮
      </button>
      {items.map((item) =>
        typeof item === 'number' ? (
          <button
            key={item}
            type="button"
            aria-label={`Page ${item}`}
            aria-current={item === page ? 'page' : undefined}
            disabled={item === page}
            onClick={() => goToPage(item, navigate)}
          >
            {item}
          </button>
        ) : (
          <span key={item} aria-hidden="true">
            …
          </span>
        ),
      )}
      <button
        type="button"
        disabled={page === pages}
        aria-label="Next page"
        onClick={() => goToPage(page + 1, navigate)}
      >
        ❯
      </button>
    </nav>
  );
};

export default CharactersPagination;
