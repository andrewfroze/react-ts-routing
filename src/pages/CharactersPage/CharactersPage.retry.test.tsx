import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { act, render, screen, waitFor } from '@testing-library/react';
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

function pendingFailure() {
  let reject!: (error: Error) => void;
  const promise = new Promise<CharactersResponse>((_resolve, rejectPromise) => {
    reject = rejectPromise;
  });
  return { promise, reject };
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

it('retries the catalog with the same URL while keeping details open', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const first = pendingFailure();
  const deferred: { resolve?: (value: CharactersResponse) => void } = {};
  const pending = new Promise<CharactersResponse>((resolve) => {
    deferred.resolve = resolve;
  });
  const request = vi
    .spyOn(charactersApi, 'getCharacters')
    .mockReturnValueOnce(first.promise)
    .mockReturnValueOnce(pending);
  const detailRequest = vi
    .spyOn(charactersApi, 'getCharacterById')
    .mockReturnValue(new Promise<Character>(() => {}));
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/character/42?page=2&query=rick'] }),
  });
  render(<RouterProvider router={router} />);

  await screen.findByText('Loading catalog...');
  act(() => first.reject(new Error('Failed to fetch')));
  expect(await screen.findByRole('alert')).toHaveTextContent('Failed to fetch');
  const details = screen.getByRole('complementary');
  await userEvent.click(screen.getByRole('button', { name: 'Retry' }));
  await screen.findByText('Loading catalog...');
  expect(request).toHaveBeenCalledTimes(2);
  expect(request).toHaveBeenLastCalledWith(2, 'rick', expect.any(AbortSignal));
  expect(router.state.location.pathname).toBe('/character/42');
  expect(router.state.location.search).toEqual({ page: 2, query: 'rick' });
  expect(screen.getByRole('complementary')).toBe(details);
  expect(detailRequest).toHaveBeenCalledTimes(1);
  if (!deferred.resolve) throw new Error('Retry request was not initialized');
  await act(async () => {
    deferred.resolve?.({
      info: { count: 21, pages: 2, next: null, prev: 1 },
      results: [characterCard],
    });
    await pending;
  });
  expect(await screen.findByRole('link', { name: /character 42/iu })).toBeVisible();
});

it('allows another retry if the repeated catalog request fails', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const first = pendingFailure();
  const second = pendingFailure();
  const request = vi
    .spyOn(charactersApi, 'getCharacters')
    .mockReturnValueOnce(first.promise)
    .mockReturnValueOnce(second.promise);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/?page=1'] }),
  });
  render(<RouterProvider router={router} />);

  await screen.findByText('Loading catalog...');
  act(() => first.reject(new Error('First failure')));
  expect(await screen.findByRole('alert')).toHaveTextContent('First failure');
  await userEvent.click(screen.getByRole('button', { name: 'Retry' }));
  await screen.findByText('Loading catalog...');
  act(() => second.reject(new Error('Second failure')));
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Second failure'));
  expect(screen.getByRole('button', { name: 'Retry' })).toBeEnabled();
  expect(request).toHaveBeenCalledTimes(2);
});
