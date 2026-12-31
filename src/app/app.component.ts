// src/app/app.component.ts
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { ApiLoadingService } from './services/api-loading.service';

@Component({
    selector: 'app-root',
    template: `
    <a class="skip-link" href="#main">Skip to content</a>
    <app-top-nav></app-top-nav>
    <main id="main">
      <router-outlet></router-outlet>
      @if (!pageData?.['servicePage']) {
        <app-contact [showEnquiries]="pageData?.['showEnquiries'] === true"></app-contact>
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

  get pageData() {
    return this.router.routerState.snapshot.root.firstChild?.data;
  }
}
