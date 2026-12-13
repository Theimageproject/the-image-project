import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { services } from '../../../assets/data/services';
import { steps } from '../../../assets/data/steps';
import { createClarityCallMailto } from '../../services/clarity-call-email';

interface ServicePageData {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  data: Array<{ secname: string; secbody: Array<{ heading: string; body?: string; items?: string[] }> }>;
}

const CORPORATE_PAGE: ServicePageData = {
  slug: 'corporate-image-workshops',
  title: 'Corporate Image Workshops',
  description: 'The Image Project offers curated group experiences for brands and corporates. Workshop format and requirements are discussed on request.',
  image: '/img/5.webp',
  imageAlt: 'Image and personal-branding guide displayed on a laptop beside a style board',
  imageWidth: 900,
  imageHeight: 900,
  data: [{ secname: 'For brands and corporates', secbody: [
    { heading: 'Curated group experiences', body: 'The Image Project offers curated group experiences for brands and corporates. Contact us to discuss your organisation’s goals and the format you have in mind.' },
  ] }],
};

@Component({
  selector: 'app-service-page',
  templateUrl: './service-page.component.html',
})
export class ServicePageComponent implements OnInit, OnDestroy {
  page!: ServicePageData;
  readonly processSteps = steps;
  faqs: Array<{ question: string; answer: string }> = [];
  relatedServices: ServicePageData[] = [];
  mailTo = '';
  private schemaElement?: HTMLScriptElement;

  constructor(
    private route: ActivatedRoute,
    private title: Title,
    private meta: Meta,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document,
  ) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.data['slug'] as string;
    const source = services.find((service: any) => service.slug === slug) as any;
    this.page = source
      ? {
          slug: source.slug,
          title: source.pageTitle,
          description: source.desc,
          image: source.image,
          imageAlt: source.imageAlt,
          imageWidth: source.imageWidth,
          imageHeight: source.imageHeight,
          data: source.data,
        }
      : CORPORATE_PAGE;
    this.mailTo = createClarityCallMailto(this.page.title);

    this.createFaqs();
    this.createRelatedServices();
    this.updateMetadata();
    this.addStructuredData();
  }

  ngOnDestroy(): void {
    if (this.schemaElement?.parentNode) {
      this.renderer.removeChild(this.document.head, this.schemaElement);
    }
  }

  private createFaqs(): void {
    const outcome = this.page.data.flatMap((section) => section.secbody)
      .find((section) => section.items?.length)?.items?.slice(0, 3).join('; ');
    this.faqs = [
      { question: `What is ${this.page.title}?`, answer: this.page.description },
      { question: `What will I take away from ${this.page.title}?`, answer: outcome || 'The service is shaped around the goals discussed during your clarity call.' },
      { question: 'What happens during the clarity call?', answer: 'The first step is a conversation about your life, goals, and what you hope to change. It helps define the right direction before a service plan is made.' },
      { question: 'How do I ask about fees and availability?', answer: 'Use the clarity call link to contact The Image Project. Confirm the fee, timing, and service format directly before booking.' },
    ];
  }

  private createRelatedServices(): void {
    this.relatedServices = (services as any[])
      .filter((service) => service.slug !== this.page.slug)
      .slice(0, 3)
      .map((service) => ({
        slug: service.slug,
        title: service.pageTitle,
        description: service.desc,
        image: service.image,
        imageAlt: service.imageAlt,
        imageWidth: service.imageWidth,
        imageHeight: service.imageHeight,
        data: service.data,
      }));
  }

  private updateMetadata(): void {
    const canonical = `https://www.theimageproject.in/${this.page.slug}/`;
    const pageTitle = `${this.page.title} | The Image Project`;
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: this.page.description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: 'The Image Project' });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: this.page.description });
    this.meta.updateTag({ property: 'og:url', content: canonical });
    this.meta.updateTag({ property: 'og:image', content: `https://www.theimageproject.in${this.page.image}` });

    let canonicalLink = this.document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = this.renderer.createElement('link');
      this.renderer.setAttribute(canonicalLink, 'rel', 'canonical');
      this.renderer.appendChild(this.document.head, canonicalLink);
    }
    this.renderer.setAttribute(canonicalLink, 'href', canonical);
  }

  private addStructuredData(): void {
    const canonical = `https://www.theimageproject.in/${this.page.slug}/`;
    const payload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${canonical}#service`,
          name: this.page.title,
          serviceType: this.page.title,
          description: this.page.description,
          provider: { '@id': 'https://www.theimageproject.in/#organization' },
          url: canonical,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.theimageproject.in/' },
            { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.theimageproject.in/#services' },
            { '@type': 'ListItem', position: 3, name: this.page.title, item: canonical },
          ],
        },
      ],
    };
    this.schemaElement = this.renderer.createElement('script');
    this.renderer.setAttribute(this.schemaElement, 'type', 'application/ld+json');
    this.renderer.setProperty(this.schemaElement, 'textContent', JSON.stringify(payload).replace(/</g, '\\u003c'));
    this.renderer.appendChild(this.document.head, this.schemaElement);
  }
}
