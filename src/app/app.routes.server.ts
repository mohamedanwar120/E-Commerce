import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'details/:id',
    renderMode: RenderMode.Client
  },
  {
    path: 'payment/:cartId',
    renderMode: RenderMode.Client
  },
  {
    path: 'details/:id/:slug',
    renderMode: RenderMode.Client
  },
  {
    path: '**',
    renderMode: RenderMode.Client
  },
];
