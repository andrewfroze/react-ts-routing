import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@/features/theme/ThemeProvider';
import Header from './Header';

afterEach(() => {
  localStorage.clear();
  vi.unstubAllGlobals();
});

it('uses the browser preference and remembers a changed theme after remounting', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));
  const user = userEvent.setup();
  const { unmount } = render(
    <ThemeProvider>
      <Header />
    </ThemeProvider>,
  );
  const toggle = screen.getByRole('switch', { name: /dark theme/iu });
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
  render(
    <ThemeProvider>
      <Header />
    </ThemeProvider>,
  );
  expect(screen.getByRole('switch', { name: /dark theme/iu })).not.toBeChecked();
  expect(
    screen.getByRole('switch', { name: /dark theme/iu }).closest('[data-theme]'),
  ).toHaveAttribute('data-theme', 'light');
});
