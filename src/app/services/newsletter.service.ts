import { Injectable } from '@angular/core';
import { ApiLoadingService } from './api-loading.service';

const NEWSLETTER_API_URL =
  'https://script.google.com/macros/s/AKfycbyAkk4bTFSEmURvCeytSPdannVTYcTzHfWMLjcn5q3Xe6xsak6XzEuZHtipeoq_FuA/exec';

@Injectable({ providedIn: 'root' })
export class NewsletterService {
  constructor(private readonly apiLoading: ApiLoadingService) {}

  async subscribe(email: string, botField = ''): Promise<'Subscribed' | 'Already subscribed'> {
    if (botField.trim()) throw new Error('Please try again.');
    const body = new URLSearchParams({
      'form-name': 'newsletter',
      email: email.trim().toLowerCase(),
      'bot-field': botField,
    });

    return this.apiLoading.track(async () => {
      const failure = 'We couldn’t confirm your subscription. Please try again.';
      let result: { ok?: boolean; message?: string };
      try {
        const response = await fetch(NEWSLETTER_API_URL, {
          method: 'POST',
          body,
          signal: AbortSignal.timeout(20000),
        });
        if (!response.ok) throw new Error(failure);
        result = await response.json();
      } catch {
        throw new Error(failure);
      }

      if (result?.ok === true) {
        if (result.message === 'Thank you for subscribing.') return 'Subscribed';
        if (result.message === 'This email is already subscribed.') return 'Already subscribed';
      }
      if (result?.ok === false && result.message === 'Enter a valid email address.') {
        throw new Error(result.message);
      }
      throw new Error(failure);
    });
  }
}
