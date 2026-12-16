import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { act, render, screen, waitFor } from '@testing-library/react';
import { routeTree } from '@/routeTree.gen';
import charactersApi from '@/shared/api/charactersApi';
import type { CharactersResponse } from '@/shared/api';

const response = (name: string): CharactersResponse => ({
  info: { count: 1, pages: 1, next: null, prev: null },
  results: [
    {
      id: name,
      name,
      status: 'Alive',
      species: 'Human',
      type: '',
      gender: 'Unknown',
      image: 'image.png',
      location: null,
      episode: [],
    },
  ],
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

it('does not replace newer search results when an older request finishes late', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  const pending: {
    old?: (value: CharactersResponse) => void;
    latest?: (value: CharactersResponse) => void;
  } = {};
  const old = new Promise<CharactersResponse>((resolve) => {
    pending.old = resolve;
  });
  const latest = new Promise<CharactersResponse>((resolve) => {
    pending.latest = resolve;
  });
  vi.spyOn(charactersApi, 'getCharacters').mockImplementation((_page, query) =>
    query === 'old' ? old : latest,
  );
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/?page=1&query=old'] }),
  });
  render(<RouterProvider router={router} />);

  await screen.findByText('Loading catalog...');
  void router.navigate({ to: '/', search: { page: 1, query: 'latest' } });
  await waitFor(() => expect(router.state.location.search.query).toBe('latest'));
  if (!pending.old || !pending.latest) throw new Error('Catalog requests were not initialized');
  const resolveLatest = pending.latest;
  const resolveOld = pending.old;
  await act(async () => {
    resolveLatest(response('Latest'));
    await latest;
  });
  expect(await screen.findByRole('link', { name: /latest/iu })).toBeVisible();
  await act(async () => {
    resolveOld(response('Old'));
    await old;
  });
  expect(screen.getByRole('link', { name: /latest/iu })).toBeVisible();
  expect(screen.queryByRole('link', { name: /old/iu })).not.toBeInTheDocument();
});
