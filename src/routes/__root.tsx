import { createRootRoute, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from '@/features/theme/ThemeProvider';
import Header from '@/shared/ui/Header';

function RootLayout() {
  return (
    <ThemeProvider>
      <Header />
      <main>
        <Outlet />
      </main>
    </ThemeProvider>
  );
}

export const Route = createRootRoute({
  component: RootLayout,
});
