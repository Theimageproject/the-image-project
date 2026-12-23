import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-not-found',
    template: `<article class="not-found-page"><p class="section-eyebrow">Page not found</p><h1>This page isn’t here.</h1><p>Return to The Image Project homepage to explore our services and process.</p><p><a href="/">Go to the homepage</a></p></article>`,
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class NotFoundComponent {}
