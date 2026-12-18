import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { routeTree } from '@/routeTree.gen';
import charactersApi from '@/shared/api/charactersApi';
import type { Character, CharacterCard, CharactersResponse } from '@/shared/api';

const characterCard: CharacterCard = {
  id: '42',
  name: 'Character 42',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Unknown',
  image: 'image.png',
  location: null,
  episode: [],
};

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

it('debounces search for 300 ms, resets the page, and replaces history', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  const request = vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 21, pages: 2, next: null, prev: 1 },
    results: [characterCard],
  });
  vi.spyOn(charactersApi, 'getCharacterById').mockReturnValue(new Promise<Character>(() => {}));
  const history = createMemoryHistory({ initialEntries: ['/character/42?page=2&query=rick'] });
  const router = createRouter({ routeTree, history });
  render(<RouterProvider router={router} />);

  const input = await screen.findByRole('searchbox', { name: 'Search characters' });
  const details = await screen.findByRole('complementary');
  expect(input).toHaveValue('rick');
  vi.useFakeTimers();
  fireEvent.change(input, { target: { value: 'mor' } });
  act(() => vi.advanceTimersByTime(299));
  expect(router.state.location.search).toEqual({ page: 2, query: 'rick' });
  fireEvent.change(input, { target: { value: 'morty' } });
  act(() => vi.advanceTimersByTime(299));
  expect(request).toHaveBeenCalledTimes(1);
  act(() => vi.advanceTimersByTime(1));
  vi.useRealTimers();

  await waitFor(() => expect(router.state.location.search).toEqual({ page: 1, query: 'morty' }));
  expect(router.state.location.pathname).toBe('/character/42');
  expect(history.length).toBe(1);
  expect(request).toHaveBeenLastCalledWith(1, 'morty', expect.any(AbortSignal));
  expect(screen.getByRole('complementary')).toBe(details);
});

it('clears the query parameter when the search is emptied', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  const request = vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 21, pages: 2, next: null, prev: 1 },
    results: [characterCard],
  });
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/?page=2&query=rick'] }),
  });
  render(<RouterProvider router={router} />);

  const input = await screen.findByRole('searchbox', { name: 'Search characters' });
  vi.useFakeTimers();
  fireEvent.change(input, { target: { value: '' } });
  act(() => vi.advanceTimersByTime(300));
  vi.useRealTimers();

  await waitFor(() => expect(router.state.location.search).toEqual({ page: 1, query: '' }));
  expect(request).toHaveBeenLastCalledWith(1, '', expect.any(AbortSignal));
});

it('restores search from browser history and cancels an uncommitted edit', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 21, pages: 2, next: null, prev: 1 },
    results: [characterCard],
  });
  const history = createMemoryHistory({
    initialEntries: ['/?page=1&query=summer', '/?page=2&query=rick'],
    initialIndex: 1,
  });
  const router = createRouter({ routeTree, history });
  render(<RouterProvider router={router} />);

  const input = await screen.findByRole('searchbox', { name: 'Search characters' });
  fireEvent.change(input, { target: { value: 'morty' } });
  act(() => history.back());
  await waitFor(() => expect(input).toHaveValue('summer'));
  await act(async () => {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 350);
    });
  });
  expect(router.state.location.search).toEqual({ page: 1, query: 'summer' });
});

it('adds the default page while preserving the detail path, search, and hash', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 0, pages: 0, next: null, prev: null },
    results: [],
  });
  vi.spyOn(charactersApi, 'getCharacterById').mockReturnValue(new Promise<Character>(() => {}));
  const history = createMemoryHistory({ initialEntries: ['/character/42?query=rick#bio'] });
  const router = createRouter({ routeTree, history });
  render(<RouterProvider router={router} />);

  await waitFor(() => expect(router.state.location.search).toEqual({ query: 'rick', page: 1 }));
  expect(router.state.location.pathname).toBe('/character/42');
  expect(router.state.location.hash).toBe('bio');
  expect(history.length).toBe(1);
  expect(await screen.findByRole('complementary')).toBeInTheDocument();
});

it('preserves catalog parameters when opening character details', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  const request = vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 1, pages: 2, next: null, prev: 1 },
    results: [characterCard],
  });
  vi.spyOn(charactersApi, 'getCharacterById').mockReturnValue(new Promise<Character>(() => {}));
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/?page=2&query=rick'] }),
  });
  render(<RouterProvider router={router} />);

  await userEvent.click(await screen.findByRole('link', { name: /character 42/iu }));
  await waitFor(() => expect(router.state.location.pathname).toBe('/character/42'));
  expect(router.state.location.search).toEqual({ page: 2, query: 'rick' });
  expect(request).toHaveBeenCalledWith(2, 'rick', expect.any(AbortSignal));
});

it('shows catalog loading alongside character details until the catalog resolves', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  const deferred: { resolve?: (value: CharactersResponse) => void } = {};
  const pendingCatalog = new Promise<CharactersResponse>((resolve) => {
    deferred.resolve = resolve;
  });
  vi.spyOn(charactersApi, 'getCharacters').mockReturnValue(pendingCatalog);
  vi.spyOn(charactersApi, 'getCharacterById').mockReturnValue(new Promise<Character>(() => {}));
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/character/42'] }),
  });
  render(<RouterProvider router={router} />);

  expect(await screen.findByText('Loading catalog...')).toBeVisible();
  expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
  const details = await screen.findByRole('complementary');
  expect(within(details).getByText('Loading character...')).toBeVisible();
  if (!deferred.resolve) throw new Error('Catalog request was not initialized');
  const resolveCatalog = deferred.resolve;
  await act(async () => {
    resolveCatalog({ info: { count: 0, pages: 0, next: null, prev: null }, results: [] });
    await pendingCatalog;
  });
  expect(screen.queryByText('Loading catalog...')).not.toBeInTheDocument();
  expect(screen.getByText('No characters found.')).toBeVisible();
  expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
  expect(screen.getByRole('complementary')).toBe(details);
});

it('loads the new URL page without replacing the open details panel', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  const deferred: { resolve?: (value: CharactersResponse) => void } = {};
  const nextPage = new Promise<CharactersResponse>((resolve) => {
    deferred.resolve = resolve;
  });
  const initialPage: CharactersResponse = {
    info: { count: 21, pages: 2, next: 2, prev: null },
    results: [characterCard],
  };
  const request = vi
    .spyOn(charactersApi, 'getCharacters')
    .mockImplementation((page) => (page === 1 ? Promise.resolve(initialPage) : nextPage));
  vi.spyOn(charactersApi, 'getCharacterById').mockReturnValue(new Promise<Character>(() => {}));
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/character/42?page=1&query=rick'] }),
  });
  render(<RouterProvider router={router} />);

  const details = await screen.findByRole('complementary');
  await screen.findByRole('link', { name: /character 42/iu });
  void router.navigate({
    to: '/character/$id',
    params: { id: '42' },
    search: { page: 2, query: 'rick' },
  });
  await waitFor(() => expect(router.state.location.search.page).toBe(2));
  expect(await screen.findByText('Loading catalog...')).toBeVisible();
  expect(screen.queryByRole('link', { name: /character 42/iu })).not.toBeInTheDocument();
  expect(screen.getByRole('complementary')).toBe(details);
  expect(request).toHaveBeenLastCalledWith(2, 'rick', expect.any(AbortSignal));
  if (!deferred.resolve) throw new Error('Second page request was not initialized');
  const resolvePage = deferred.resolve;
  await act(async () => {
    resolvePage({
      info: { count: 21, pages: 2, next: null, prev: 1 },
      results: initialPage.results,
    });
    await nextPage;
  });
});

it('shows catalog errors without removing the details panel', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  const error = new Error('Network failed');
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(charactersApi, 'getCharacters').mockRejectedValue(error);
  vi.spyOn(charactersApi, 'getCharacterById').mockReturnValue(new Promise<Character>(() => {}));
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/character/42'] }),
  });
  render(<RouterProvider router={router} />);

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Failed to load catalog: Network failed',
  );
  expect(screen.getByRole('complementary')).toBeInTheDocument();
  expect(log).toHaveBeenCalledWith('Failed to load catalog:', error);
});

it.each(['0', 'abc'])('shows an error for invalid page %s', async (page) => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  const request = vi.spyOn(charactersApi, 'getCharacters');
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [`/?page=${page}`] }),
  });
  render(<RouterProvider router={router} />);

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Page must be a positive whole number.',
  );
  expect(request).not.toHaveBeenCalled();
});

it('shows an error for a page beyond the search results', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: null, pages: null, next: null, prev: null },
    results: [],
  });
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/?page=99&query=rick'] }),
  });
  render(<RouterProvider router={router} />);

  expect(await screen.findByRole('alert')).toHaveTextContent('Page 99 is not available.');
});

it('reports missing pagination information for nonempty results', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: null, pages: null, next: null, prev: null },
    results: [characterCard],
  });
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/?page=1'] }),
  });
  render(<RouterProvider router={router} />);

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Catalog pagination information is unavailable.',
  );
});
