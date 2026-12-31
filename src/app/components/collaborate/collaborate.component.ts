import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { PageMetadata } from '../../services/page-metadata';
import { BrandLogosService } from '../../services/brand-logos.service';
import { ApiLoadingService } from '../../services/api-loading.service';

@Component({
  selector: 'app-collaborate',
  standalone: true,
  imports: [AsyncPipe],
  template: `
    @if (logos | async; as partners) {
      <section class="brand-partners" aria-labelledby="partners-heading">
        <h1 class="section-title" id="partners-heading">Previous Brand <em>Collaborations</em></h1>
        <div class="partner-logos">
          @for (logo of partners; track logo.id) {
            <img crossorigin="anonymous" referrerpolicy="no-referrer" (error)="restoreLogo($event, logo.id)"
                 [src]="logo.src" [alt]="logo.alt" width="480" height="480">
          }
        </div>
      </section>
    }
    <section class="corporate-workshops service-page-hero" aria-labelledby="corporate-heading">
      <div class="service-page-copy">
              <h1 id="corporate-heading">Corporate Image Workshops</h1>
                  <p class="service-answer">The Image Project offers curated group experiences for brands and corporates. Workshop format and requirements are discussed on request.</p>
                      <div class="service-page-actions">
                                  <a class="btn-primary service-know-more" href="/corporate-image-workshops/?from=collaborate">Know More</a>
                                      </div>
                                        </div>
                                          <img class="service-page-image" src="/img/corporate-workshop.png" alt="Corporate workshop room with a presentation screen and an agenda on a flip chart" decoding="async">
                                          </section>
  `,
  styles: [`
  .corporate-workshops { width: min(88%, 76rem); margin-inline: auto; padding-top: var(--space-xl); }
  .partner-logos img { width: 80%; justify-self: center; }
  @media (min-width: 901px) { .corporate-workshops { align-items: stretch; } .corporate-workshops .service-page-image { height: 0; min-height: 100%; aspect-ratio: auto; object-fit: contain; } }
    :host {
      display: block;
      padding-top: clamp(7rem, 14vh, 10rem);
    }

    .brand-partners {
      width: min(88%, 76rem);
      margin-inline: auto;
      padding-bottom: var(--space-xl);
    }

    .partner-logos {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 12rem));
      gap: clamp(1rem, 2vw, 2rem);
      margin-top: clamp(1.5rem, 3vw, 2.5rem);
    }

    img {
      width: 100%;
      height: auto;
      border-radius: 0.25rem;
    }
  `],
})
export class CollaborateComponent {
  private readonly gallery = inject(BrandLogosService);
  readonly logos = inject(ApiLoadingService).track(() => this.gallery.load());
  private fallback?: ReturnType<BrandLogosService['savedLogos']>;

  constructor(metadata: PageMetadata) {
    metadata.setPage(
      'Collaborate | The Image Project',
      'Enquire about brand collaborations and corporate workshops with The Image Project.',
      'enquire',
      'Collaborate',
    );
  }

  async restoreLogo(event: Event, id: string): Promise<void> {
    const image = event.target as HTMLImageElement;
    if (!image.src.startsWith('data:')) {
      this.fallback ??= this.gallery.savedLogos();
      const saved = (await this.fallback)?.find(logo => logo.id === id);
      if (saved) {
        image.src = saved.src;
        return;
      }
    }
    image.hidden = true;
  }
}
