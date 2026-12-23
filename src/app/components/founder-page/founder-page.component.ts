
import { Component, Inject, OnInit, Renderer2, DOCUMENT, ChangeDetectionStrategy } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
    selector: 'app-founder-page',
    templateUrl: './founder-page.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class FounderPageComponent implements OnInit {
  constructor(
    private title: Title,
    private meta: Meta,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document,
  ) {}

  ngOnInit(): void {
    const pageTitle = 'Dr. Meghana Muralidharan | Image Consultant & Colour Analyst';
    const description = 'Meet Dr. Meghana Muralidharan, image consultant and personal colour analyst with a background in medicine and clinical cosmetology.';
    const canonical = 'https://www.theimageproject.in/dr-meghana-muralidharan/';
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'profile' });
    this.meta.updateTag({ property: 'og:site_name', content: 'The Image Project' });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: canonical });
    this.meta.updateTag({ property: 'og:image', content: 'https://www.theimageproject.in/img/founder.webp' });
    let link = this.document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.renderer.createElement('link');
      this.renderer.setAttribute(link, 'rel', 'canonical');
      this.renderer.appendChild(this.document.head, link);
    }
    this.renderer.setAttribute(link, 'href', canonical);
  }
}
