import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { routeTree } from '@/routeTree.gen';
import charactersApi from '@/shared/api/charactersApi';
import type { Character, CharacterCard } from '@/shared/api';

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
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

it.each([
  { page: 1, total: 2, numbers: [1, 2], gaps: 0 },
  { page: 1, total: 42, numbers: [1, 2, 3, 4, 5, 42], gaps: 1 },
  { page: 20, total: 42, numbers: [1, 18, 19, 20, 21, 22, 42], gaps: 2 },
  { page: 42, total: 42, numbers: [1, 38, 39, 40, 41, 42], gaps: 1 },
])(
  'shows the correct page window for page $page of $total',
  async ({ page, total, numbers, gaps }) => {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
    vi.stubGlobal('scrollTo', vi.fn());
    vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
      info: { count: total, pages: total, next: null, prev: null },
      results: [characterCard],
    });
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: [`/?page=${page}`] }),
    });
    render(<RouterProvider router={router} />);

    const pagination = within(
      await screen.findByRole('navigation', { name: 'Pagination' }, { timeout: 3000 }),
    );
    const buttons = pagination.getAllByRole('button', { name: /^Page \d+$/u });
    expect(buttons.map((button) => Number(button.textContent))).toEqual(numbers);
    expect(pagination.getByRole('button', { name: `Page ${page}` })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(pagination.getByRole('button', { name: `Page ${page}` })).toBeDisabled();
    expect(pagination.queryAllByText('…')).toHaveLength(gaps);
    expect(pagination.getByRole('button', { name: 'Previous page' })).toHaveProperty(
      'disabled',
      page === 1,
    );
    expect(pagination.getByRole('button', { name: 'Next page' })).toHaveProperty(
      'disabled',
      page === total,
    );
  },
);

it('navigates pages while preserving the query and open details', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  vi.stubGlobal('scrollTo', vi.fn());
  const request = vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 21, pages: 2, next: 2, prev: null },
    results: [characterCard],
  });
  vi.spyOn(charactersApi, 'getCharacterById').mockReturnValue(new Promise<Character>(() => {}));
  const history = createMemoryHistory({ initialEntries: ['/character/42?page=1&query=rick'] });
  const router = createRouter({ routeTree, history });
  render(<RouterProvider router={router} />);

  const details = await screen.findByRole('complementary');
  await userEvent.click(await screen.findByRole('button', { name: 'Page 2' }));
  await waitFor(() => expect(router.state.location.search).toEqual({ page: 2, query: 'rick' }));
  expect(router.state.location.pathname).toBe('/character/42');
  expect(request).toHaveBeenLastCalledWith(2, 'rick', expect.any(AbortSignal));
  expect(screen.getByRole('complementary')).toBe(details);
  expect(history.length).toBe(2);
  expect(await screen.findByRole('button', { name: 'Page 2', current: 'page' })).toBeVisible();
  await userEvent.click(screen.getByRole('button', { name: 'Previous page' }));
  await waitFor(() => expect(router.state.location.search.page).toBe(1));
  await userEvent.click(await screen.findByRole('button', { name: 'Next page' }));
  await waitFor(() => expect(router.state.location.search.page).toBe(2));
});
