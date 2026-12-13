// src/app/app.component.ts
import { Component } from '@angular/core';

@Component({
  selector:  'app-root',
  template:  `
    <a class="skip-link" href="#main">Skip to content</a>
    <app-top-nav></app-top-nav>
    <main id="main">
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `,
  styles: [`
    main { display: block; }
  `],
})
export class AppComponent {
  title = 'the-image-project';
}
