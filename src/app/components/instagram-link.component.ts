import { Component } from '@angular/core';

@Component({
  selector: 'app-instagram-link',
  standalone: true,
  template: `
    <a href="https://www.instagram.com/meghanarefines?hvrq=dmJlcXJyZjVtNmIz&amp;utm_source=qr"
       target="_blank" rel="noopener noreferrer" aria-label="&#64;meghanarefines on Instagram">
      <i class="pi pi-instagram" aria-hidden="true"></i>
      &#64;meghanarefines
    </a>
  `,
  styles: `
    a {
      display: inline-flex;
      align-items: center;
      gap: 0.45em;
      color: inherit;
      text-decoration: underline;
      text-underline-offset: 0.2em;
    }

    .pi-instagram {
      font-size: 1.1em;
    }
  `,
})
export class InstagramLinkComponent {}
