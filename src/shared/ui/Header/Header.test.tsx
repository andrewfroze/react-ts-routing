import { createMemoryHistory, createRouter, RouterProvider } from '@tanstack/react-router';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { routeTree } from '@/routeTree.gen';
import charactersApi from '@/shared/api/charactersApi';

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
  vi.unstubAllGlobals();
});

function createTestRouter() {
  return createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/?page=1'] }),
  });
}

it('uses the browser preference and remembers a changed theme after remounting', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));
  vi.stubGlobal('scrollTo', vi.fn());
  vi.spyOn(charactersApi, 'getCharacters').mockResolvedValue({
    info: { count: 0, pages: 0, next: null, prev: null },
    results: [],
  });
  const user = userEvent.setup();
  const { unmount } = render(<RouterProvider router={createTestRouter()} />);
  const toggle = await screen.findByRole('switch', { name: /dark theme/iu });
  const themedContainer = toggle.closest('[data-theme]');

  expect(toggle).toBeChecked();
  expect(themedContainer).toHaveAttribute('data-theme', 'dark');
  await user.click(toggle);
  expect(toggle).not.toBeChecked();
  expect(themedContainer).toHaveAttribute('data-theme', 'light');
  await user.keyboard('[Space]');
  expect(toggle).toBeChecked();
  await user.keyboard('[Space]');
  expect(toggle).not.toBeChecked();
  await waitFor(() => expect(localStorage.getItem('theme')).toBe('"light"'));

  unmount();
  render(<RouterProvider router={createTestRouter()} />);
  const remountedToggle = await screen.findByRole('switch', { name: /dark theme/iu });
  expect(remountedToggle).not.toBeChecked();
  expect(remountedToggle.closest('[data-theme]')).toHaveAttribute('data-theme', 'light');
});
