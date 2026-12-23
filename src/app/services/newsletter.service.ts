import { Injectable } from '@angular/core';
import { ApiLoadingService } from './api-loading.service';

const NEWSLETTER_API_URL =
  'https://script.google.com/macros/s/AKfycbyAkk4bTFSEmURvCeytSPdannVTYcTzHfWMLjcn5q3Xe6xsak6XzEuZHtipeoq_FuA/exec';

@Injectable({ providedIn: 'root' })
export class NewsletterService {
  constructor(private readonly apiLoading: ApiLoadingService) {}

  async subscribe(email: string, botField = ''): Promise<void> {
    const body = new URLSearchParams({
      'form-name': 'newsletter',
      email: email.trim().toLowerCase(),
      'bot-field': botField,
    });

    await this.apiLoading.track(() => fetch(NEWSLETTER_API_URL, {
      method: 'POST',
      mode: 'no-cors',
      body,
    }));
  }
}
