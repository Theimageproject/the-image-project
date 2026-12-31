import { Injectable } from '@angular/core';

interface PartnerLogo {
  id: string;
  alt: string;
  src: string;
}

@Injectable({ providedIn: 'root' })
export class BrandLogosService {
  async load(): Promise<PartnerLogo[] | null> {
    try {
      const response = await fetch('/brand-partners-feed?t=' + Date.now(), {
        cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) throw new Error('Drive listing unavailable');
      const template = document.createElement('template');
      template.innerHTML = await response.text();
      const folder = template.content.querySelector('.flip-entries');
      if (!folder) throw new Error('Invalid Drive listing');

      const logos: PartnerLogo[] = [];
      const version = Date.now();
      for (const entry of Array.from(folder.querySelectorAll('.flip-entry'))) {
        const id = entry.id.match(/^entry-([\w-]+)$/)?.[1];
        const name = entry.querySelector('.flip-entry-title')?.textContent?.trim();
        if (!id || !name || !/\.(svg|png|jpe?g|webp|gif|avif)$/i.test(name)) continue;
        logos.push({
          id,
          alt: name.replace(/\.[^.]+$/, '').replaceAll('_', ' '),
          src: `https://drive.usercontent.google.com/download?id=${id}&export=download&t=${version}`,
        });
      }
      return logos.length ? logos : null;
    } catch {
      return this.savedLogos();
    }
  }

  async savedLogos(): Promise<PartnerLogo[] | null> {
    try {
      const response = await fetch('/img/brand-logos.json');
      if (!response.ok) return null;
      const logos: PartnerLogo[] = await response.json();
      return logos.length ? logos : null;
    } catch {
      return null;
    }
  }
}
