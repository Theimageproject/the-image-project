import { Component, Inject, OnDestroy, OnInit, Renderer2, DOCUMENT, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { services } from '../../../assets/data/services';
import { servicePageContent, type ServicePageContent } from '../../../assets/data/service-page-content';
import {
  createB2BEnquiryMailto,
  createServiceEnquiryMailto,
  type ServiceEnquiryDraftKey,
} from '../../services/clarity-call-email';

interface ServicePageData {
  slug: string;
  title: string;
  description: string;
  seoTitle?: string;
  seoDescription?: string;
  image: string;
  imageAlt: string;
  content?: ServicePageContent;
}

const CORPORATE_PAGE: ServicePageData = {
  slug: 'corporate-image-workshops',
  title: 'Corporate Image Workshops',
  description: 'The Image Project offers curated group experiences for brands and corporates. Workshop format and requirements are discussed on request.',
  image: '/img/5.webp',
  imageAlt: 'Image and personal-branding guide displayed on a laptop beside a style board',
};

const CORPORATE_FAQS = [
  {
    question: 'What are corporate image workshops?',
    answer: 'The Image Project offers curated group experiences for brands and corporate teams. A workshop can be discussed around the organisation’s goals, audience and the kind of experience the group is looking for. The format and requirements are agreed in a conversation before a programme is confirmed.',
  },
  {
    question: 'Can a workshop be tailored to our team?',
    answer: 'Yes. Start by sharing the team, audience and goals you have in mind. The discussion can shape a relevant workshop outline, then confirm the programme format and requirements with The Image Project before scheduling. That makes the proposal specific to your organisation.',
  },
  {
    question: 'How do we discuss timing, fees and format?',
    answer: 'Use the clarity call link to describe your organisation’s goals and the group you have in mind. The Image Project can discuss the workshop format and requirements with you. Confirm fees, dates and any arrangements directly before making a booking.',
  },
];

@Component({
    selector: 'app-service-page',
    templateUrl: './service-page.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ServicePageComponent implements OnInit, OnDestroy {
  page!: ServicePageData;
  faqs: Array<{ question: string; answer: string }> = [];
  relatedServices: Pick<ServicePageData, 'slug' | 'title'>[] = [];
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
    const source = services.find(service => service.slug === slug);
    this.page = source
      ? {
          slug: source.slug,
          title: source.name,
          description: servicePageContent[source.slug].directAnswer,
          seoTitle: source.seoTitle,
          seoDescription: source.seoDescription,
          image: source.image,
          imageAlt: source.imageAlt,
          content: servicePageContent[source.slug],
        }
      : CORPORATE_PAGE;
    this.mailTo = this.page.slug === CORPORATE_PAGE.slug
      ? createB2BEnquiryMailto('corporate-enquiry')
      : createServiceEnquiryMailto(this.page.slug as ServiceEnquiryDraftKey);

    this.faqs = this.page.content?.faqs ?? CORPORATE_FAQS;
    const relatedSlugs = source?.relatedSlugs ?? ['power-dressing-professional-image'];
    this.relatedServices = relatedSlugs.flatMap(relatedSlug => {
      if (relatedSlug === CORPORATE_PAGE.slug) {
        return [{ slug: relatedSlug, title: CORPORATE_PAGE.title }];
      }
      const related = services.find(service => service.slug === relatedSlug);
      return related ? [{ slug: relatedSlug, title: related.name }] : [];
    });
    this.updateMetadata();
    this.addStructuredData();
  }

  ngOnDestroy(): void {
    if (this.schemaElement?.parentNode) {
      this.renderer.removeChild(this.document.head, this.schemaElement);
    }
  }

  private updateMetadata(): void {
    const canonical = `https://www.theimageproject.in/${this.page.slug}/`;
    const pageTitle = this.page.seoTitle ?? `${this.page.title} | The Image Project`;
    const description = this.page.seoDescription ?? this.page.description;
    this.title.setTitle(this.page.title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: 'The Image Project' });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });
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
          '@type': 'FAQPage',
          '@id': `${canonical}#faq`,
          mainEntity: this.faqs.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: answer,
            },
          })),
        },
      ],
    };
    this.schemaElement = this.renderer.createElement('script');
    this.renderer.setAttribute(this.schemaElement, 'type', 'application/ld+json');
    const schemaText = JSON.stringify(payload).replace(/</g, '\\u003c');
    this.renderer.appendChild(this.schemaElement, this.renderer.createText(schemaText));
    this.renderer.appendChild(this.document.head, this.schemaElement);
  }
}
