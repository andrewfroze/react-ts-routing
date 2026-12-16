import { createFileRoute } from '@tanstack/react-router';
import CharacterDetailsPage from '@/pages/CharacterDetailsPage';

export const Route = createFileRoute('/_catalog/character/$id')({
  component: CharacterDetailsPage,
  remountDeps: ({ params }) => ({ id: params.id }),
});
