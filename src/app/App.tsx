import { RouterProvider } from '@tanstack/react-router';
import router from '@/app/routing/Router';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
function App() {
  return <RouterProvider router={router} />;
}

export default App;
