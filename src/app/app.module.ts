// src/app/app.module.ts
import { NgModule }      from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { AppComponent }        from './app.component';
import { TopNavComponent }     from './components/top-nav/top-nav.component';
import { FooterComponent }     from './components/footer/footer.component';
import { RevealDirective }     from './directives/reveal.directive';
import { appRoutes } from './app.routes';
import { FounderPageComponent } from './components/founder-page/founder-page.component';
import { ServicePageComponent } from './components/service-page/service-page.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { HomeComponent } from './components/home/home.component';
import { ServicesComponent } from './components/services/services.component';
import { PlanComponent } from './components/plan/plan.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { InstagramLinkComponent } from './components/instagram-link.component';
import { ContactComponent } from './components/contact/contact.component';

@NgModule({
  declarations: [
    AppComponent,
    TopNavComponent,
    HomeComponent,
    ServicesComponent,
    PlanComponent,
    TestimonialsComponent,
    ContactComponent,
    FooterComponent,
    RevealDirective,
    FounderPageComponent,
    ServicePageComponent,
    NotFoundComponent,
  ],
  imports: [
    BrowserModule,
    InstagramLinkComponent,
    RouterModule.forRoot(appRoutes, {
      anchorScrolling: 'enabled',
      scrollPositionRestoration: 'enabled',
    }),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
