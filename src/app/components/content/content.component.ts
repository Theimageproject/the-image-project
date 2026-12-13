// src/app/components/content/content.component.ts
import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy } from '@angular/core';
import { services } from '../../../assets/data/services';
import { steps } from '../../../assets/data/steps';
import { testimonials } from '../../../assets/data/testimonials';
import { CLARITY_CALL_BODY_ENCODED, CLARITY_CALL_GMAIL_URL, CLARITY_CALL_MAILTO, CLARITY_CALL_SUBJECT } from '../../services/clarity-call-email';
import { Subject, takeUntil, timer } from 'rxjs';

interface Service {
  num: string;
  name: string;
  slug: string;
  pageTitle: string;
  desc: string;
  wide?: boolean;
  image?: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  data?: any;
}

interface Step {
  num: string;
  label: string;
  name: string;
  desc: string;
}

interface Testimonial {
  text: string;
  name: string;
  detail: string;
  featured: boolean;
}

@Component({
  selector: 'app-content',
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css'],
})
export class ContentComponent implements OnDestroy {

  services: Service[] = services;

  steps: Step[] = steps

  testimonials: Testimonial[] = testimonials;

  // content.component.ts

  readonly mailSubject = CLARITY_CALL_SUBJECT;
  readonly mailBody = CLARITY_CALL_BODY_ENCODED;
  readonly mailTo = CLARITY_CALL_MAILTO;
  readonly gmailUrl = CLARITY_CALL_GMAIL_URL;

  private destroy$ = new Subject<void>();
  private visibilityHandler?: () => void;

  constructor(@Inject(DOCUMENT) private document: Document) { }

  onImgError(event: Event): void {
    console.error('Image failed to load:', (event.target as HTMLImageElement).src);
  }


  openMail(event: MouseEvent): void {
    event.preventDefault();
    let appOpened = false;

    this.visibilityHandler = () => {
      if (this.document.visibilityState === 'hidden') {
        appOpened = true;
      }
    };

    this.document.addEventListener('visibilitychange', this.visibilityHandler);

    window.location.href = this.mailTo;
    timer(1000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        if (this.visibilityHandler) {
          this.document.removeEventListener('visibilitychange', this.visibilityHandler);
          this.visibilityHandler = undefined;
        }

        if (!appOpened) {
          window.open(this.gmailUrl, '_blank', 'noopener');
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    if (this.visibilityHandler) {
      this.document.removeEventListener('visibilitychange', this.visibilityHandler);
    }
  }
}
