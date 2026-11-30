import { RenderMode, ServerRoute } from '@angular/ssr';


export const serverRoutes: ServerRoute[] = [
  {
    path:'profile',
    renderMode: RenderMode.Prerender
  },
  {
    path:'friends',
    renderMode: RenderMode.Prerender
  },
  {
    path:'confs',
    renderMode: RenderMode.Prerender
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
