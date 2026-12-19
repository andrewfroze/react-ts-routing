import { useContext } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeContext } from './ThemeContext';
import { ThemeProvider } from './ThemeProvider';

function ThemeConsumer() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('Missing theme provider');

  return <button onClick={() => context.setTheme('light')}>{context.theme}</button>;
}

afterEach(() => {
  localStorage.clear();
  vi.unstubAllGlobals();
});

it('uses the browser preference when no theme is saved', () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));
  render(
    <ThemeProvider>
      <ThemeConsumer />
    </ThemeProvider>,
  );
  expect(screen.getByRole('button', { name: 'dark' })).toBeInTheDocument();
});

it('uses and updates a saved preference', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
  localStorage.setItem('theme', JSON.stringify('dark'));
  render(
    <ThemeProvider>
      <ThemeConsumer />
    </ThemeProvider>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'dark' }));
  await waitFor(() => expect(localStorage.getItem('theme')).toBe('"light"'));
});
