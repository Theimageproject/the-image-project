import { Component, Inject, Input, OnDestroy, DOCUMENT, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageMetadata } from '../../services/page-metadata';
import { Subject, takeUntil, timer } from 'rxjs';
import {
  CLARITY_CALL_GMAIL_URL,
  CLARITY_CALL_MAILTO,
  createB2BEnquiryGmailUrl,
  createB2BEnquiryMailto,
} from '../../services/clarity-call-email';
import { NewsletterService } from '../../services/newsletter.service';

@Component({
    selector: 'app-contact',
    host: { '[class.enquire-page]': 'isEnquirePage' },
    templateUrl: './contact.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ContactComponent implements OnDestroy {
  readonly mailTo = CLARITY_CALL_MAILTO;
  readonly gmailUrl = CLARITY_CALL_GMAIL_URL;
  readonly b2bMailTo = createB2BEnquiryMailto('brand-partnership');
  readonly b2bGmailUrl = createB2BEnquiryGmailUrl('brand-partnership');
  readonly corporateMailTo = createB2BEnquiryMailto('corporate-enquiry');
  readonly corporateGmailUrl = createB2BEnquiryGmailUrl('corporate-enquiry');
  newsletterSubmitting = false;
  newsletterEmail = '';
  newsletterMessage = '';

  private readonly destroy$ = new Subject<void>();
  private visibilityHandler?: () => void;
  private newsletterMessageTimer?: ReturnType<typeof setTimeout>;

  @Input() showEnquiries = false;
  readonly isEnquirePage: boolean;

  constructor(
    route: ActivatedRoute,
    pageMetadata: PageMetadata,
    @Inject(DOCUMENT) private readonly document: Document,
    private readonly newsletterService: NewsletterService,
  ) {
    this.isEnquirePage = route.snapshot.component === ContactComponent;
    if (this.isEnquirePage) {
      pageMetadata.setPage(
        'Enquire | The Image Project',
        'Enquire about brand collaborations and corporate workshops with The Image Project.',
        'enquire',
        'Enquire',
      );
    }
  }

  openMail(event: MouseEvent, mailTo = this.mailTo, gmailUrl = this.gmailUrl): void {
    event.preventDefault();
    let appOpened = false;

    this.visibilityHandler = () => {
      if (this.document.visibilityState === 'hidden') {
        appOpened = true;
      }
    };
    this.document.addEventListener('visibilitychange', this.visibilityHandler);

    window.location.href = mailTo;
    timer(1000).pipe(takeUntil(this.destroy$)).subscribe(() => {
      if (this.visibilityHandler) {
        this.document.removeEventListener('visibilitychange', this.visibilityHandler);
        this.visibilityHandler = undefined;
      }
      if (!appOpened) {
        window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      }
    });
  }

  async subscribeToNewsletter(event: Event): Promise<void> {
    event.preventDefault();
    if (this.newsletterSubmitting) return;

    const form = event.currentTarget as HTMLFormElement;
    const formData = new FormData(form);
    const email = String(formData.get('email') || '').trim();
    const botField = String(formData.get('bot-field') || '');

    this.clearNewsletterMessageTimer();
    this.newsletterSubmitting = true;
    this.newsletterMessage = '';
    try {
      await this.newsletterService.subscribe(email, botField);
      form.reset();
      this.newsletterEmail = '';
      this.newsletterMessage = 'Subscribed';
      this.newsletterMessageTimer = setTimeout(() => {
        this.newsletterMessage = '';
        this.newsletterMessageTimer = undefined;
      }, 5000);
    } catch (error) {
      this.newsletterMessage = error instanceof Error
        ? error.message
        : 'We could not send your subscription request. Please try again.';
    } finally {
      this.newsletterSubmitting = false;
    }
  }

  updateNewsletterEmail(event: Event): void {
    this.newsletterEmail = (event.target as HTMLInputElement).value;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.clearNewsletterMessageTimer();
    if (this.visibilityHandler) {
      this.document.removeEventListener('visibilitychange', this.visibilityHandler);
    }
  }

  private clearNewsletterMessageTimer(): void {
    if (this.newsletterMessageTimer) {
      clearTimeout(this.newsletterMessageTimer);
      this.newsletterMessageTimer = undefined;
    }
  }
}
