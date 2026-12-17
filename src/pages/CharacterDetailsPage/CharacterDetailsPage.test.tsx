import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { routeTree } from '@/routeTree.gen';
import charactersApi from '@/shared/api/charactersApi';
import type { Character } from '@/shared/api';

const character: Character = {
  id: '42',
  name: 'Character 42',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Unknown',
  image: 'image.png',
  origin: {
    id: null,
    name: 'unknown',
    type: null,
    dimension: null,
  },
  location: {
    id: '1',
    name: 'Earth',
    type: 'Planet',
    dimension: 'C-137',
  },
  episode: [],
};

const detailedCharacter: Character = {
  ...character,
  type: 'Cyborg',
  gender: 'Male',
  origin: {
    id: '1',
    name: 'Earth',
    type: 'Planet',
    dimension: 'C-137',
  },
  location: null,
  episode: [{ id: '1', name: 'Pilot', episode: 'S01E01' }],
};

function finishAnimation(element: Element) {
  // React uses the WebKit-prefixed event when jsdom lacks AnimationEvent.
  fireEvent(element, new Event('webkitAnimationEnd', { bubbles: true }));
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

it.each([
  {
    previous: 'no previous route',
    initialEntries: ['/character/42'],
    initialIndex: 0,
    finishEntranceFirst: false,
    expectedSearch: { page: 1, query: '' },
  },
  {
    previous: 'a previous character',
    initialEntries: ['/character/7', '/character/42'],
    initialIndex: 1,
    finishEntranceFirst: true,
    expectedSearch: { page: 1, query: '' },
  },
  {
    previous: 'an existing catalog search',
    initialEntries: ['/character/42?page=2&query=rick'],
    initialIndex: 0,
    finishEntranceFirst: true,
    expectedSearch: { page: 2, query: 'rick' },
  },
])(
  'closes details to the catalog with $previous',
  async ({ initialEntries, initialIndex, finishEntranceFirst, expectedSearch }) => {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
    vi.stubGlobal('scrollTo', vi.fn());
    vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
      info: { count: 21, pages: 2, next: null, prev: null },
      results: [character],
    });
    vi.spyOn(charactersApi, 'getCharacterById').mockResolvedValue(character);
    const history = createMemoryHistory({ initialEntries, initialIndex });
    const router = createRouter({ routeTree, history });
    render(<RouterProvider router={router} />);

    const details = await screen.findByRole('complementary');
    await within(details).findByRole('heading', { name: 'Character 42', level: 2 });
    expect(within(details).getByText('No episodes listed.')).toBeInTheDocument();
    const origin = within(within(details).getByRole('region', { name: 'Origin' }));
    expect(origin.getByText('Dimension: Not specified')).toBeInTheDocument();
    expect(origin.queryByText(/^Type:/u)).not.toBeInTheDocument();
    const closeButton = within(details).getByRole('button', { name: 'Close details' });
    if (finishEntranceFirst) finishAnimation(details);
    await userEvent.click(closeButton);

    expect(router.state.location.pathname).toBe('/character/42');
    expect(closeButton).toBeDisabled();
    finishAnimation(closeButton);
    expect(router.state.location.pathname).toBe('/character/42');
    if (!finishEntranceFirst) finishAnimation(details);
    const panel = closeButton.parentElement;
    if (!panel) throw new Error('Missing details panel');
    finishAnimation(panel);

    await waitFor(() => expect(router.state.location.pathname).toBe('/'));
    expect(router.state.location.search).toEqual(expectedSearch);
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /character 42/iu })).toBeInTheDocument();
  },
);

it('shows character and location details, and collapsible episodes', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 1, pages: 1, next: null, prev: null },
    results: [detailedCharacter],
  });
  vi.spyOn(charactersApi, 'getCharacterById').mockResolvedValue(detailedCharacter);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/character/42'] }),
  });
  render(<RouterProvider router={router} />);

  const details = within(await screen.findByRole('complementary'));
  await details.findByRole('heading', { name: 'Character 42', level: 2 });
  expect(details.getByText('Human - Alive')).toBeInTheDocument();
  expect(details.getByText('Male')).toBeInTheDocument();
  expect(details.getByText('♂')).toHaveAttribute('aria-hidden', 'true');
  expect(details.getByText('Type: Cyborg')).toBeInTheDocument();
  const origin = within(details.getByRole('region', { name: 'Origin' }));
  expect(origin.getByText('Name: Earth')).toBeInTheDocument();
  expect(origin.getByText('Type: Planet')).toBeInTheDocument();
  expect(origin.getByText('Dimension: C-137')).toBeInTheDocument();
  expect(origin.queryByText('Residents')).not.toBeInTheDocument();
  const location = within(details.getByRole('region', { name: 'Last known location' }));
  expect(location.getByText('Location information unavailable.')).toBeInTheDocument();
  const episodes = within(details.getByRole('region', { name: 'Episodes' }));
  const episode = episodes.getByText('S01E01 - Pilot');
  expect(episode).not.toBeVisible();
  await userEvent.click(episodes.getByText('Episodes'));
  expect(episode).toBeVisible();
  await userEvent.click(episodes.getByText('Episodes'));
  expect(episode).not.toBeVisible();
  expect(episodes.queryByText('2013')).not.toBeInTheDocument();
});

it('keeps the panel mounted while character details load', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  const deferred: { resolve?: (value: Character) => void } = {};
  const pendingCharacter = new Promise<Character>((resolve) => {
    deferred.resolve = resolve;
  });
  vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 1, pages: 1, next: null, prev: null },
    results: [character],
  });
  vi.spyOn(charactersApi, 'getCharacterById').mockReturnValue(pendingCharacter);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });
  render(<RouterProvider router={router} />);

  await userEvent.click(await screen.findByRole('link', { name: /character 42/iu }));
  const panel = await screen.findByRole('complementary');
  expect(within(panel).getByRole('status')).toHaveTextContent('Loading character...');
  expect(within(panel).queryByRole('heading', { name: 'Character 42' })).not.toBeInTheDocument();
  finishAnimation(panel);
  const closeButton = within(panel).getByRole('button', { name: 'Close details' });
  await userEvent.click(closeButton);
  if (!deferred.resolve) throw new Error('Character request was not initialized');
  const resolveCharacter = deferred.resolve;
  await act(async () => {
    resolveCharacter(character);
    await pendingCharacter;
  });
  expect(await within(panel).findByRole('heading', { name: 'Character 42' })).toBeVisible();
  expect(screen.getByRole('complementary')).toBe(panel);
  expect(closeButton).toBeDisabled();
  const panelContent = closeButton.parentElement;
  if (!panelContent) throw new Error('Missing details panel');
  finishAnimation(panelContent);
  await waitFor(() => expect(router.state.location.pathname).toBe('/'));
});

it('can close the panel while loading and cancels the request', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 1, pages: 1, next: null, prev: null },
    results: [character],
  });
  const request = vi
    .spyOn(charactersApi, 'getCharacterById')
    .mockReturnValue(new Promise<Character>(() => {}));
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/character/42'] }),
  });
  render(<RouterProvider router={router} />);

  const details = await screen.findByRole('complementary');
  await within(details).findByRole('status');
  finishAnimation(details);
  const button = within(details).getByRole('button', { name: 'Close details' });
  await userEvent.click(button);
  const panel = button.parentElement;
  if (!panel) throw new Error('Missing details panel');
  finishAnimation(panel);

  await waitFor(() => expect(router.state.location.pathname).toBe('/'));
  expect(request.mock.calls[0]?.[1]?.aborted).toBe(true);
  expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
});

it('shows an error when loading character details fails', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  const error = new Error('Network failed');
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 1, pages: 1, next: null, prev: null },
    results: [character],
  });
  vi.spyOn(charactersApi, 'getCharacterById').mockRejectedValue(error);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/character/42'] }),
  });
  render(<RouterProvider router={router} />);

  const details = await screen.findByRole('complementary');
  expect(await within(details).findByRole('alert')).toHaveTextContent(
    'Failed to load character details.',
  );
  expect(within(details).getByRole('button', { name: 'Close details' })).toBeEnabled();
  expect(log).toHaveBeenCalledWith('Failed to load character details:', error);
});

it('resets the close animation when a different character is opened', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  const nextCharacter = { ...character, id: '7', name: 'Character 7' };
  vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 1, pages: 1, next: null, prev: null },
    results: [nextCharacter],
  });
  const request = vi
    .spyOn(charactersApi, 'getCharacterById')
    .mockImplementation((id) =>
      id === '7' ? Promise.resolve(nextCharacter) : new Promise<Character>(() => {}),
    );
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/character/42'] }),
  });
  render(<RouterProvider router={router} />);

  const details = await screen.findByRole('complementary');
  finishAnimation(details);
  const closeButton = within(details).getByRole('button', { name: 'Close details' });
  await userEvent.click(closeButton);
  expect(closeButton).toBeDisabled();
  await userEvent.click(screen.getByRole('link', { name: /character 7/iu }));

  await waitFor(() => expect(router.state.location.pathname).toBe('/character/7'));
  const nextDetails = await screen.findByRole('complementary');
  expect(within(nextDetails).getByRole('button', { name: 'Close details' })).toBeEnabled();
  expect(await within(nextDetails).findByRole('heading', { name: 'Character 7' })).toBeVisible();
  expect(request.mock.calls[0]?.[1]?.aborted).toBe(true);
});
