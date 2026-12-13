import { Routes } from '@angular/router';
import { ContentComponent } from './components/content/content.component';
import { FounderPageComponent } from './components/founder-page/founder-page.component';
import { ServicePageComponent } from './components/service-page/service-page.component';
import { NotFoundComponent } from './components/not-found/not-found.component';

export const appRoutes: Routes = [
  { path: '', component: ContentComponent },
  { path: 'dr-meghana-muralidharan', component: FounderPageComponent },
  { path: 'korean-personal-colour-analysis', component: ServicePageComponent, data: { slug: 'korean-personal-colour-analysis' } },
  { path: 'body-shape-assessment', component: ServicePageComponent, data: { slug: 'body-shape-assessment' } },
  { path: 'face-shape-evaluation', component: ServicePageComponent, data: { slug: 'face-shape-evaluation' } },
  { path: 'power-dressing', component: ServicePageComponent, data: { slug: 'power-dressing' } },
  { path: 'presence-and-image-edit', component: ServicePageComponent, data: { slug: 'presence-and-image-edit' } },
  { path: 'signature-style-discovery', component: ServicePageComponent, data: { slug: 'signature-style-discovery' } },
  { path: 'style-reset', component: ServicePageComponent, data: { slug: 'style-reset' } },
  { path: 'personal-styling-and-event-shopping', component: ServicePageComponent, data: { slug: 'personal-styling-and-event-shopping' } },
  { path: 'the-wedding-edit', component: ServicePageComponent, data: { slug: 'the-wedding-edit' } },
  { path: 'corporate-image-workshops', component: ServicePageComponent, data: { slug: 'corporate-image-workshops' } },
  { path: '**', component: NotFoundComponent },
];
