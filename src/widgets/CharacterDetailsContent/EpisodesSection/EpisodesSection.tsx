import type { EpisodeDetails } from '@/shared/api/models';
import styles from './EpisodesSection.module.css';

const EpisodesSection = ({ episodes }: { episodes: EpisodeDetails[] }) => (
  <section className={styles.section} aria-label="Episodes">
    <details>
      <summary>
        <h3>Episodes</h3>
      </summary>
      {episodes.length > 0 ? (
        <ul className={styles.episodes}>
          {episodes.map((episode) => (
            <li key={episode.id}>
              {episode.episode} - {episode.name}
            </li>
          ))}
        </ul>
      ) : (
        <p>No episodes listed.</p>
      )}
    </details>
  </section>
);

export default EpisodesSection;
