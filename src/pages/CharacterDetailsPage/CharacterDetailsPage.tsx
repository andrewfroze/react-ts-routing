import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Route } from '@/routes/_catalog.character.$id';
import CharacterDetailsContent from '@/widgets/CharacterDetailsContent/CharacterDetailsContent';

import styles from './CharacterDetailsPage.module.css';

const CharacterDetailsPage = () => {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const [phase, setPhase] = useState<'entering' | 'open' | 'queued' | 'closing'>('entering');

  return (
    <aside
      className={styles.characterDetails}
      onAnimationEnd={(event) => {
        if (event.target !== event.currentTarget) return;
        if (phase === 'entering') setPhase('open');
        if (phase === 'queued') setPhase('closing');
      }}
    >
      <div
        className={`${styles.panel} ${phase === 'closing' ? styles.closing : ''}`}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget && phase === 'closing') {
            void navigate({
              to: '/',
              search: (previous) => ({
                ...previous,
                page: previous.page ?? 1,
                query: previous.query,
              }),
            });
          }
        }}
      >
        <button
          className={styles.closeButton}
          type="button"
          aria-label="Close details"
          disabled={phase === 'queued' || phase === 'closing'}
          onClick={() => setPhase(phase === 'entering' ? 'queued' : 'closing')}
        >
          {'❯'}
        </button>
        <div className={styles.content}>
          <CharacterDetailsContent id={id} />
        </div>
      </div>
    </aside>
  );
};

export default CharacterDetailsPage;
