import { createFileRoute, Outlet } from '@tanstack/react-router';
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

export const Route = createFileRoute('/_catalog')({
  component: CatalogLayout,
  loader: () => charactersApi.getCharacters(),
});
