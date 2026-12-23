// src/app/app.component.ts
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ContactComponent } from './components/contact/contact.component';
import { Router } from '@angular/router';
import { ApiLoadingService } from './services/api-loading.service';

@Component({
    selector: 'app-root',
    template: `
    <a class="skip-link" href="#main">Skip to content</a>
    <app-top-nav></app-top-nav>
    <main id="main">
      <router-outlet></router-outlet>
      @if (showSharedContact) {
        <app-contact></app-contact>
      }
    </main>
    <app-footer></app-footer>
    @if (apiLoading.isLoading$ | async) {
      <div class="global-api-loading" role="status" aria-live="polite" aria-label="Loading">
        <span class="global-api-loading__spinner" aria-hidden="true"></span>
        <span class="global-api-loading__label">Please wait…</span>
      </div>
    }
    `,
    styles: [`
    main { display: block; }
  `],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent {
  constructor(
    private readonly router: Router,
    public readonly apiLoading: ApiLoadingService,
  ) {}

  get showSharedContact(): boolean {
    const page = this.router.routerState.snapshot.root.firstChild;
    return page?.component !== ContactComponent && page?.data['servicePage'] !== true && !page?.data['ownsContact'];
  }
}
