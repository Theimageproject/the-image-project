// src/app/app.module.ts
import { NgModule }      from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { CommonModule }  from '@angular/common';
import { RouterModule } from '@angular/router';

import { AppComponent }        from './app.component';
import { TopNavComponent }     from './components/top-nav/top-nav.component';
import { ContentComponent }    from './components/content/content.component';
import { FooterComponent }     from './components/footer/footer.component';
import { RevealDirective }     from './directives/reveal.directive';
import { appRoutes } from './app.routes';
import { FounderPageComponent } from './components/founder-page/founder-page.component';
import { ServicePageComponent } from './components/service-page/service-page.component';
import { NotFoundComponent } from './components/not-found/not-found.component';

@NgModule({
  declarations: [
    AppComponent,
    TopNavComponent,
    ContentComponent,
    FooterComponent,
    RevealDirective,
    FounderPageComponent,
    ServicePageComponent,
    NotFoundComponent,
  ],
  imports: [
    BrowserModule,
    CommonModule,
    RouterModule.forRoot(appRoutes, {
      anchorScrolling: 'enabled',
      scrollPositionRestoration: 'enabled',
    }),
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
