import { CollaborateComponent } from './components/collaborate/collaborate.component';
import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { FounderPageComponent } from './components/founder-page/founder-page.component';
import { ServicePageComponent } from './components/service-page/service-page.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { ServicesComponent } from './components/services/services.component';
import { PlanComponent } from './components/plan/plan.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';

export const appRoutes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'services', component: ServicesComponent },
  { path: 'process', component: PlanComponent },
  { path: 'stories', component: TestimonialsComponent },
  { path: 'enquire', component: CollaborateComponent, data: { showEnquiries: true } },
  { path: 'dr-meghana-muralidharan', component: FounderPageComponent },
  { path: 'korean-colour-analysis', component: ServicePageComponent, data: { slug: 'korean-colour-analysis', servicePage: true } },
  { path: 'body-shape-analysis', component: ServicePageComponent, data: { slug: 'body-shape-analysis', servicePage: true } },
  { path: 'face-shape-analysis', component: ServicePageComponent, data: { slug: 'face-shape-analysis', servicePage: true } },
  { path: 'power-dressing-professional-image', component: ServicePageComponent, data: { slug: 'power-dressing-professional-image', servicePage: true } },
  { path: 'the-signature-360', component: ServicePageComponent, data: { slug: 'the-signature-360', servicePage: true } },
  { path: 'wardrobe-audit-style-reset', component: ServicePageComponent, data: { slug: 'wardrobe-audit-style-reset', servicePage: true } },
  { path: 'event-styling', component: ServicePageComponent, data: { slug: 'event-styling', servicePage: true } },
  { path: 'personal-shopper', component: ServicePageComponent, data: { slug: 'personal-shopper', servicePage: true } },
  { path: 'bridal-styling', component: ServicePageComponent, data: { slug: 'bridal-styling', servicePage: true } },
  { path: 'corporate-image-workshops', component: ServicePageComponent, data: { slug: 'corporate-image-workshops', servicePage: true } },
  { path: 'korean-personal-colour-analysis', redirectTo: '/korean-colour-analysis', pathMatch: 'full' },
  { path: 'body-shape-assessment', redirectTo: '/body-shape-analysis', pathMatch: 'full' },
  { path: 'face-shape-evaluation', redirectTo: '/face-shape-analysis', pathMatch: 'full' },
  { path: 'power-dressing', redirectTo: '/power-dressing-professional-image', pathMatch: 'full' },
  { path: 'image-consultant', redirectTo: '/the-signature-360', pathMatch: 'full' },
  { path: 'find-your-personal-style', redirectTo: '/wardrobe-audit-style-reset', pathMatch: 'full' },
  { path: 'presence-and-image-edit', redirectTo: '/the-signature-360', pathMatch: 'full' },
  { path: 'signature-style-discovery', redirectTo: '/wardrobe-audit-style-reset', pathMatch: 'full' },
  { path: 'style-reset', redirectTo: '/wardrobe-audit-style-reset', pathMatch: 'full' },
  { path: 'personal-styling-and-event-shopping', redirectTo: '/services', pathMatch: 'full' },
  { path: 'the-wedding-edit', redirectTo: '/bridal-styling', pathMatch: 'full' },
  { path: '**', component: NotFoundComponent },
];
