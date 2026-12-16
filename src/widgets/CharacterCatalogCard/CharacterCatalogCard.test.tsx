import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { render, screen, within } from '@testing-library/react';
import { routeTree } from '@/routeTree.gen';
import charactersApi from '@/shared/api/charactersApi';
import type { CharacterCard } from '@/shared/api';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

it('shows character information and omits empty optional fields', async () => {
  const character: CharacterCard = {
    id: '1',
    name: 'Character One',
    status: 'Alive',
    species: 'Human',
    type: 'Cyborg',
    gender: 'Unknown',
    image: 'image.png',
    location: { id: '1', name: 'Earth', type: 'Planet' },
    episode: [{ id: '1', name: 'Pilot', episode: 'S01E01' }],
  };
  const withoutOptional = {
    ...character,
    id: '2',
    name: 'Character Two',
    status: 'Dead',
    type: '',
    location: null,
    episode: [],
  };
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 2, pages: 1, next: null, prev: null },
    results: [character, withoutOptional],
  });
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });
  render(<RouterProvider router={router} />);

  const first = within(await screen.findByRole('link', { name: /Character One/iu }));
  expect(first.getByText('Human - Alive')).toBeInTheDocument();
  expect(first.getByText('Type: Cyborg')).toBeInTheDocument();
  expect(first.getByText('Last known location:')).toBeInTheDocument();
  expect(first.getByText('Earth')).toBeInTheDocument();
  expect(first.getByText('First seen in:')).toBeInTheDocument();
  expect(first.getByText('Pilot')).toBeInTheDocument();

  const second = within(screen.getByRole('link', { name: /Character Two/iu }));
  expect(second.getByText('Human - Dead')).toBeInTheDocument();
  expect(second.getByText('Unknown')).toBeInTheDocument();
  expect(second.queryByText(/^Type:/u)).not.toBeInTheDocument();
  expect(second.queryByText('First seen in:')).not.toBeInTheDocument();
});
