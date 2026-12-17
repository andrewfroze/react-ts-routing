import { createRouter } from '@tanstack/react-router';

import { routeTree } from '@/routeTree.gen';

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof Router;
  }
}

const Router = createRouter({
  routeTree,
  basepath: import.meta.env.BASE_URL || '/',
});

export default Router;
